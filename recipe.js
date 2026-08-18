

/* =========================================================
   RELIABLE LOCAL RECIPE IMAGES
   These SVG thumbnails never depend on an external image host.
========================================================= */

function localRecipeImage(title, emoji = "🍽️") {
    const safeTitle = String(title).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;",
        '"': "&quot;", "'": "&#39;"
    }[c]));

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1000" height="700" viewBox="0 0 1000 700">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fffaf3"/>
          <stop offset="1" stop-color="#f4dfc8"/>
        </linearGradient>
      </defs>
      <rect width="1000" height="700" fill="url(#bg)"/>
      <circle cx="500" cy="290" r="190" fill="#ffffff" opacity=".95"/>
      <circle cx="500" cy="290" r="155" fill="#f7eadb"/>
      <text x="500" y="335" text-anchor="middle" font-size="150">${emoji}</text>
      <text x="500" y="555" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="700" fill="#70462b">${safeTitle}</text>
      <text x="500" y="605" text-anchor="middle" font-family="Arial, sans-serif" font-size="22" fill="#8c7b70">Homemade Recipes</text>
    </svg>`;

    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const recipes = [

    /* =========================================================
       DESSERTS
    ========================================================= */

   {
    id: 1,
    category: "Desserts",
    name: {
        en: "Chocolate Cake",
        ar: "كيكة الشوكولاتة"
    },
    image:
       "https://www.dessertfortwo.com/wp-content/uploads/2018/11/Chocolate-Mousse-Cake-12-735x1103.jpg",
    time: "50 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "All-Purpose Flour", ar: "دقيق" },
            quantity: "2 cups"
        },
        {
            name: { en: "Cocoa Powder", ar: "كاكاو خام" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Vegetable Oil", ar: "زيت نباتي" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Mix 2 cups of flour with 1/2 cup of cocoa powder and 1.5 cups of sugar.",
            "Add 2 eggs, 1 cup of milk, and 1/2 cup of oil.",
            "Mix all ingredients until smooth.",
            "Pour the batter into a greased cake pan.",
            "Bake at 180°C for 35–40 minutes.",
            "Let the cake cool before serving."
        ],
        ar: [
            "يتم خلط كوبين من الدقيق مع نصف كوب من الكاكاو وكوب ونصف من السكر.",
            "تتم إضافة بيضتين وكوب من اللبن ونصف كوب من الزيت.",
            "تُخلط جميع المكونات حتى يصبح الخليط ناعمًا.",
            "يُصب الخليط في قالب كيك مدهون بالزيت.",
            "تُخبز الكيكة على درجة حرارة 180 لمدة 35 إلى 40 دقيقة.",
            "تُترك الكيكة لتبرد قبل التقديم."
        ]
    }
},

{
    id: 2,
    category: "Desserts",
    name: {
        en: "Chocolate Brownies",
        ar: "براونيز الشوكولاتة"
    },
    image:
        "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=1200&q=80",
    time: "40 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Dark Chocolate", ar: "شوكولاتة داكنة" },
            quantity: "200 g"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "150 g"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1 cup"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "3 eggs"
        },
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "3/4 cup"
        }
    ],
    steps: {
        en: [
            "Melt 200 g of dark chocolate with 150 g of butter.",
            "Add 1 cup of sugar and mix well.",
            "Add 3 eggs one at a time.",
            "Add 3/4 cup of flour and mix gently.",
            "Pour the mixture into a lined baking pan.",
            "Bake at 180°C for 25–30 minutes.",
            "Let the brownies cool before cutting."
        ],
        ar: [
            "تُذاب 200 جرام من الشوكولاتة الداكنة مع 150 جرام من الزبدة.",
            "يُضاف كوب من السكر ويتم الخلط جيدًا.",
            "تُضاف 3 بيضات واحدة تلو الأخرى.",
            "يُضاف ثلاثة أرباع كوب من الدقيق ويتم التقليب برفق.",
            "يُصب الخليط في صينية مبطنة بورق الزبدة.",
            "تُخبز على درجة حرارة 180 لمدة 25 إلى 30 دقيقة.",
            "تُترك البراونيز لتبرد قبل التقطيع."
        ]
    }
},

{
    id: 3,
    category: "Desserts",
    name: {
        en: "Tiramisu",
        ar: "تيراميسو"
    },
    image:
        "https://www.bunsenburnerbakery.com/wp-content/uploads/2016/06/easy-tiramisu-square-29-720x540.jpg",
    time: "30 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Mascarpone Cheese", ar: "جبنة ماسكاربوني" },
            quantity: "500 g"
        },
        {
            name: { en: "Ladyfinger Biscuits", ar: "بسكويت ليدي فينجر" },
            quantity: "200 g"
        },
        {
            name: { en: "Coffee", ar: "قهوة" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Cocoa Powder", ar: "كاكاو خام" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Prepare 1.5 cups of strong coffee and let it cool.",
            "Mix 500 g of mascarpone cheese with 1/2 cup of sugar.",
            "Dip the ladyfinger biscuits briefly into the coffee.",
            "Arrange the biscuits in the bottom of a serving dish.",
            "Spread a layer of the mascarpone mixture over the biscuits.",
            "Repeat the layers until all ingredients are used.",
            "Dust the top with cocoa powder and refrigerate for at least 4 hours."
        ],
        ar: [
            "تُحضّر كوب ونصف من القهوة القوية وتُترك لتبرد.",
            "تُخلط 500 جرام من جبنة الماسكاربوني مع نصف كوب من السكر.",
            "يُغمس بسكويت ليدي فينجر سريعًا في القهوة.",
            "يُرتب البسكويت في قاع طبق التقديم.",
            "تُضاف طبقة من خليط الماسكاربوني فوق البسكويت.",
            "تُكرر الطبقات حتى انتهاء جميع المكونات.",
            "يُرش الكاكاو على الوجه ويُحفظ في الثلاجة لمدة 4 ساعات على الأقل."
        ]
    }
},

{
    id: 4,
    category: "Desserts",
    name: {
        en: "Red Velvet Cake",
        ar: "كيكة ريد فيلفت"
    },
    image:
        "https://www.savingdessert.com/wp-content/uploads/2018/12/Red-Velvet-Cake-4.jpg",
    time: "60 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "2.5 cups"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Cocoa Powder", ar: "كاكاو خام" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Buttermilk", ar: "لبن رايب" },
            quantity: "1 cup"
        },
        {
            name: { en: "Red Food Coloring", ar: "لون طعام أحمر" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Mix 2.5 cups of flour with 2 tablespoons of cocoa powder.",
            "Beat 2 eggs with 1.5 cups of sugar.",
            "Add 1 cup of buttermilk and 1 tablespoon of red food coloring.",
            "Gradually add the dry ingredients and mix well.",
            "Pour the batter into a greased cake pan.",
            "Bake at 175°C for 35–40 minutes.",
            "Let the cake cool completely before decorating."
        ],
        ar: [
            "يتم خلط كوبين ونصف من الدقيق مع ملعقتين كبيرتين من الكاكاو.",
            "يُخفق بيضتان مع كوب ونصف من السكر.",
            "يُضاف كوب من اللبن الرايب وملعقة كبيرة من لون الطعام الأحمر.",
            "تُضاف المكونات الجافة تدريجيًا ويتم الخلط جيدًا.",
            "يُصب الخليط في قالب كيك مدهون.",
            "تُخبز على درجة حرارة 175 لمدة 35 إلى 40 دقيقة.",
            "تُترك الكيكة لتبرد تمامًا قبل التزيين."
        ]
    }
},

{
    id: 5,
    category: "Desserts",
    name: {
        en: "Apple Pie",
        ar: "فطيرة التفاح"
    },
    image:
        "https://daddioskitchen.com/wp-content/uploads/2022/11/IMG-2885.jpg",
    time: "70 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Apples", ar: "تفاح" },
            quantity: "5 apples"
        },
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "2 cups"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "150 g"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "3/4 cup"
        },
        {
            name: { en: "Cinnamon", ar: "قرفة" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Peel and slice 5 apples.",
            "Mix the apples with 3/4 cup of sugar and 1 teaspoon of cinnamon.",
            "Prepare the dough using 2 cups of flour and 150 g of butter.",
            "Place half of the dough in the bottom of the pie pan.",
            "Add the apple filling.",
            "Cover with the remaining dough.",
            "Bake at 180°C for 40–45 minutes."
        ],
        ar: [
            "يُقشر 5 حبات من التفاح ويتم تقطيعها إلى شرائح.",
            "يُخلط التفاح مع ثلاثة أرباع كوب من السكر وملعقة صغيرة من القرفة.",
            "تُجهز العجينة باستخدام كوبين من الدقيق و150 جرام من الزبدة.",
            "يوضع نصف العجين في قاع قالب الفطيرة.",
            "تُضاف حشوة التفاح.",
            "يُغطى الوجه بباقي العجين.",
            "تُخبز على درجة حرارة 180 لمدة 40 إلى 45 دقيقة."
        ]
    }
},

{
    id: 6,
    category: "Desserts",
    name: {
        en: "Chocolate Cookies",
        ar: "كوكيز الشوكولاتة"
    },
    image:
        "https://scientificallysweet.com/wp-content/uploads/2020/04/IMG_4556-feature.jpg",
    time: "30 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "2 cups"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "150 g"
        },
        {
            name: { en: "Brown Sugar", ar: "سكر بني" },
            quantity: "3/4 cup"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        },
        {
            name: { en: "Chocolate Chips", ar: "شوكولاتة شيبس" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Beat 150 g of butter with 3/4 cup of brown sugar.",
            "Add 1 egg and mix well.",
            "Gradually add 2 cups of flour.",
            "Add 1 cup of chocolate chips.",
            "Shape the dough into small balls.",
            "Place them on a baking tray.",
            "Bake at 180°C for 10–12 minutes."
        ],
        ar: [
            "تُخفق 150 جرام من الزبدة مع ثلاثة أرباع كوب من السكر البني.",
            "تُضاف بيضة ويتم الخلط جيدًا.",
            "يُضاف كوبان من الدقيق تدريجيًا.",
            "تُضاف كوب من شوكولاتة الشيبس ويتم التقليب.",
            "تُشكل العجينة إلى كرات صغيرة.",
            "تُرتب الكرات في صينية الخَبز.",
            "تُخبز على درجة حرارة 180 لمدة 10 إلى 12 دقيقة."
        ]
    }
},

{
    id: 7,
    category: "Desserts",
    name: {
        en: "Pancakes",
        ar: "بان كيك"
    },
    image:
        "https://www.recipetineats.com/tachyon/2017/06/Pancakes-SQ.jpg",
    time: "20 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1.25 cups"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Baking Powder", ar: "بيكنج بودر" },
            quantity: "2 tsp"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Mix 1.5 cups of flour with 2 tablespoons of sugar and 2 teaspoons of baking powder.",
            "Add 1 egg and 1.25 cups of milk.",
            "Mix until the batter becomes smooth.",
            "Heat a non-stick pan over medium heat.",
            "Pour a small amount of batter into the pan.",
            "Cook until bubbles appear, then flip.",
            "Serve with honey, chocolate, or fresh fruit."
        ],
        ar: [
            "يُخلط كوب ونصف من الدقيق مع ملعقتين كبيرتين من السكر وملعقتين صغيرتين من البيكنج بودر.",
            "تُضاف بيضة وكوب وربع من اللبن.",
            "تُخلط المكونات حتى يصبح الخليط ناعمًا.",
            "تُسخن مقلاة غير لاصقة على نار متوسطة.",
            "يُصب مقدار صغير من الخليط في المقلاة.",
            "يُطهى حتى تظهر الفقاعات ثم يتم قلبه على الجانب الآخر.",
            "يُقدم مع العسل أو الشوكولاتة أو الفاكهة الطازجة."
        ]
    }
},

{
    id: 8,
    category: "Desserts",
    name: {
        en: "Crème Brûlée",
        ar: "كريم بروليه"
    },
    image:
        "https://images.food52.com/ObMfFKaGpH0oNCLXF8U9u_YfgvQ=/39e677d8-0746-4e8b-8b90-1d73e436078b--DuckEggCremeBrulee_horiz.JPG",
    time: "50 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Heavy Cream", ar: "كريمة خفق" },
            quantity: "2 cups"
        },
        {
            name: { en: "Egg Yolks", ar: "صفار البيض" },
            quantity: "5 yolks"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Vanilla", ar: "فانيليا" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Heat 2 cups of heavy cream with 1 teaspoon of vanilla.",
            "Whisk 5 egg yolks with 1/2 cup of sugar.",
            "Slowly add the warm cream to the egg mixture.",
            "Pour the mixture into small ramekins.",
            "Bake in a water bath at 160°C for 35–40 minutes.",
            "Let the custard cool and refrigerate for at least 2 hours.",
            "Sprinkle sugar on top and caramelize before serving."
        ],
        ar: [
            "تُسخن كوبان من كريمة الخفق مع ملعقة صغيرة من الفانيليا.",
            "يُخفق 5 من صفار البيض مع نصف كوب من السكر.",
            "تُضاف الكريمة الدافئة تدريجيًا إلى خليط البيض.",
            "يُصب الخليط في قوالب صغيرة.",
            "تُخبز في حمام مائي على درجة حرارة 160 لمدة 35 إلى 40 دقيقة.",
            "تُترك لتبرد ثم تُحفظ في الثلاجة لمدة ساعتين على الأقل.",
            "يُرش السكر على الوجه ويتم تحميره قبل التقديم."
        ]
    }
},

{
    id: 9,
    category: "Desserts",
    name: {
        en: "Rice Pudding",
        ar: "رز بلبن"
    },
    image:
        "https://www.momontimeout.com/wp-content/uploads/2021/08/creamy-rice-pudding-recipe-square.jpeg",
    time: "40 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Rice", ar: "أرز" },
            quantity: "1 cup"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "4 cups"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "3/4 cup"
        },
        {
            name: { en: "Cornstarch", ar: "نشا" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Vanilla", ar: "فانيليا" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Coconut", ar: "جوز هند" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Wash 1 cup of rice and cook it with 2 cups of water until tender.",
            "Add 4 cups of milk and 3/4 cup of sugar.",
            "Mix 2 tablespoons of cornstarch with a little cold milk.",
            "Add the cornstarch mixture to the rice and milk.",
            "Cook over medium heat while stirring until the mixture thickens.",
            "Add 1 teaspoon of vanilla and mix well.",
            "Pour the rice pudding into serving bowls and garnish with coconut."
        ],
        ar: [
            "يُغسل كوب من الأرز ويُطهى مع كوبين من الماء حتى ينضج.",
            "يُضاف 4 أكواب من اللبن وثلاثة أرباع كوب من السكر.",
            "تُذاب ملعقتان كبيرتان من النشا في كمية صغيرة من اللبن البارد.",
            "يُضاف خليط النشا إلى الأرز واللبن.",
            "يُطهى الخليط على نار متوسطة مع التقليب حتى يصبح قوامه كثيفًا.",
            "تُضاف ملعقة صغيرة من الفانيليا ويتم الخلط جيدًا.",
            "يُصب رز بلبن في أطباق التقديم ويُزين بجوز الهند."
        ]
    }
},

{
    id: 10,
    category: "Desserts",
    name: {
        en: "Chocolate Mousse",
        ar: "موس الشوكولاتة"
    },
    image:
        "https://www.cookingclassy.com/wp-content/uploads/2020/02/chocolate-mousse-3.jpg",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Dark Chocolate", ar: "شوكولاتة داكنة" },
            quantity: "200 g"
        },
        {
            name: { en: "Heavy Cream", ar: "كريمة خفق" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Vanilla", ar: "فانيليا" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Melt 200 g of dark chocolate over a double boiler.",
            "Let the chocolate cool slightly.",
            "Whip 1.5 cups of heavy cream with 2 tablespoons of sugar.",
            "Add 1 teaspoon of vanilla.",
            "Fold the melted chocolate gently into the whipped cream.",
            "Divide the mousse into serving cups.",
            "Refrigerate for at least 2 hours before serving."
        ],
        ar: [
            "تُذاب 200 جرام من الشوكولاتة الداكنة في حمام مائي.",
            "تُترك الشوكولاتة لتبرد قليلًا.",
            "تُخفق كوب ونصف من كريمة الخفق مع ملعقتين كبيرتين من السكر.",
            "تُضاف ملعقة صغيرة من الفانيليا.",
            "تُضاف الشوكولاتة المذابة إلى الكريمة ويتم التقليب برفق.",
            "يُقسم الموس في أكواب التقديم.",
            "يُحفظ في الثلاجة لمدة ساعتين على الأقل قبل التقديم."
        ]
    }
},


    /* =========================================================
       PASTA
    ========================================================= */

   {
    id: 11,
    category: "Pasta",
    name: {
        en: "Creamy Chicken Pasta",
        ar: "مكرونة بالفراخ والكريمة"
    },
    image:
        "https://www.recipetineats.com/tachyon/2016/12/Creamy-Chicken-Bacon-Pasta-4.jpg",
    time: "35 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Pasta", ar: "مكرونة" },
            quantity: "250 g"
        },
        {
            name: { en: "Chicken Breast", ar: "صدور فراخ" },
            quantity: "300 g"
        },
        {
            name: { en: "Cooking Cream", ar: "كريمة طبخ" },
            quantity: "1 cup"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "2 cloves"
        },
        {
            name: { en: "Parmesan", ar: "جبنة بارميزان" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of pasta.",
            "Cut 300 g of chicken breast into small pieces.",
            "Cook the chicken until golden.",
            "Add 2 cloves of minced garlic.",
            "Add 1 cup of cooking cream.",
            "Add 1/2 cup of parmesan cheese.",
            "Mix the sauce with the pasta.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 250 جرام من المكرونة.",
            "تُقطع 300 جرام من صدور الفراخ إلى قطع صغيرة.",
            "تُطهى الفراخ حتى يصبح لونها ذهبيًا.",
            "يُضاف فصان من الثوم المفروم.",
            "يُضاف كوب من كريمة الطبخ.",
            "يُضاف نصف كوب من جبنة البارميزان.",
            "يُخلط الصوص مع المكرونة.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 12,
    category: "Pasta",
    name: {
        en: "Spaghetti Bolognese",
        ar: "سباجيتي بولونيز"
    },
    image:
        "https://cravinghomecooked.com/wp-content/uploads/2024/07/spaghetti-bolognese-1-22.jpg",
    time: "45 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Spaghetti", ar: "سباجيتي" },
            quantity: "300 g"
        },
        {
            name: { en: "Ground Beef", ar: "لحم مفروم" },
            quantity: "300 g"
        },
        {
            name: { en: "Tomato Sauce", ar: "صلصة طماطم" },
            quantity: "2 cups"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "2 cloves"
        },
        {
            name: { en: "Olive Oil", ar: "زيت زيتون" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Boil 300 g of spaghetti according to the package instructions.",
            "Heat 2 tablespoons of olive oil in a pan.",
            "Add 1 chopped onion and cook until soft.",
            "Add 300 g of ground beef and cook until browned.",
            "Add 2 cloves of minced garlic.",
            "Add 2 cups of tomato sauce and simmer for 15 minutes.",
            "Mix the sauce with the spaghetti.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 300 جرام من السباجيتي حسب التعليمات الموجودة على العبوة.",
            "يُسخن ملعقتان كبيرتان من زيت الزيتون في مقلاة.",
            "يُضاف بصلة مفرومة وتُطهى حتى تصبح طرية.",
            "يُضاف 300 جرام من اللحم المفروم ويُطهى حتى يتغير لونه.",
            "يُضاف فصان من الثوم المفروم.",
            "تُضاف كوبان من صلصة الطماطم وتُترك لمدة 15 دقيقة.",
            "يُخلط الصوص مع السباجيتي.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 13,
    category: "Pasta",
    name: {
        en: "Mac and Cheese",
        ar: "مكرونة بالجبنة"
    },
    image:
        "https://imagesvc.meredithcorp.io/v3/mm/image?url=https%3A%2F%2Fstatic.onecms.io%2Fwp-content%2Fuploads%2Fsites%2F43%2F2022%2F03%2F19%2F238691-Simple-Macaroni-And-Cheese-mfs_006.jpg&w=160&q=60&c=sc&poi=auto&orient=true&h=90",
    time: "30 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Macaroni", ar: "مكرونة" },
            quantity: "250 g"
        },
        {
            name: { en: "Cheddar Cheese", ar: "جبنة شيدر" },
            quantity: "2 cups"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "2 cups"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "3 tbsp"
        },
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of macaroni until tender.",
            "Melt 3 tablespoons of butter in a saucepan.",
            "Add 2 tablespoons of flour and mix well.",
            "Gradually add 2 cups of milk while stirring.",
            "Add 2 cups of cheddar cheese.",
            "Stir until the cheese melts and the sauce becomes creamy.",
            "Add the cooked macaroni and mix well.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 250 جرام من المكرونة حتى تنضج.",
            "تُذاب 3 ملاعق كبيرة من الزبدة في وعاء.",
            "يُضاف ملعقتان كبيرتان من الدقيق ويتم الخلط جيدًا.",
            "يُضاف كوبان من اللبن تدريجيًا مع التقليب.",
            "تُضاف كوبان من جبنة الشيدر.",
            "يُقلب الخليط حتى تذوب الجبنة ويصبح الصوص كريميًا.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 14,
    category: "Pasta",
    name: {
        en: "Penne Arrabbiata",
        ar: "مكرونة بيني أرابياتا"
    },
    image:
        "https://www.andy-cooks.com/cdn/shop/articles/20250710035519-andy-20cooks-20-20quick-20arrabbiata-20pasta-20recipe_daf853ef-dee8-4da0-8701-b8dda36397bf.jpg?v=1773806187",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Penne Pasta", ar: "مكرونة بيني" },
            quantity: "300 g"
        },
        {
            name: { en: "Tomato Sauce", ar: "صلصة طماطم" },
            quantity: "2 cups"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Chili Flakes", ar: "فلفل حار مجفف" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Olive Oil", ar: "زيت زيتون" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Boil 300 g of penne pasta.",
            "Heat 2 tablespoons of olive oil in a pan.",
            "Add 3 cloves of minced garlic.",
            "Add 1 teaspoon of chili flakes.",
            "Add 2 cups of tomato sauce.",
            "Simmer the sauce for 10 minutes.",
            "Add the cooked pasta and mix well.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 300 جرام من مكرونة البيني.",
            "يُسخن ملعقتان كبيرتان من زيت الزيتون في مقلاة.",
            "يُضاف 3 فصوص من الثوم المفروم.",
            "تُضاف ملعقة صغيرة من الفلفل الحار المجفف.",
            "تُضاف كوبان من صلصة الطماطم.",
            "يُترك الصوص على نار هادئة لمدة 10 دقائق.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 15,
    category: "Pasta",
    name: {
        en: "Lasagna",
        ar: "لازانيا"
    },
    image:
        "https://asimplepalate.com/wp-content/uploads/2025/02/lasagna-with-meat-sauce-scaled.jpg",
    time: "70 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Lasagna Sheets", ar: "شرائح لازانيا" },
            quantity: "250 g"
        },
        {
            name: { en: "Ground Beef", ar: "لحم مفروم" },
            quantity: "400 g"
        },
        {
            name: { en: "Tomato Sauce", ar: "صلصة طماطم" },
            quantity: "2 cups"
        },
        {
            name: { en: "Mozzarella Cheese", ar: "جبنة موتزاريلا" },
            quantity: "2 cups"
        },
        {
            name: { en: "Bechamel Sauce", ar: "صوص بشاميل" },
            quantity: "2 cups"
        }
    ],
    steps: {
        en: [
            "Cook 400 g of ground beef in a pan.",
            "Add 2 cups of tomato sauce and simmer for 10 minutes.",
            "Prepare the lasagna sheets according to the package instructions.",
            "Place a layer of meat sauce in a baking dish.",
            "Add a layer of lasagna sheets.",
            "Add a layer of bechamel sauce and mozzarella cheese.",
            "Repeat the layers until all ingredients are used.",
            "Bake at 180°C for 35–40 minutes."
        ],
        ar: [
            "يُطهى 400 جرام من اللحم المفروم في مقلاة.",
            "تُضاف كوبان من صلصة الطماطم ويُترك الخليط لمدة 10 دقائق.",
            "تُجهز شرائح اللازانيا حسب التعليمات الموجودة على العبوة.",
            "توضع طبقة من صوص اللحم في صينية للخبز.",
            "تُضاف طبقة من شرائح اللازانيا.",
            "تُضاف طبقة من البشاميل وجبنة الموتزاريلا.",
            "تُكرر الطبقات حتى انتهاء جميع المكونات.",
            "تُخبز على درجة حرارة 180 لمدة 35 إلى 40 دقيقة."
        ]
    }
},

{
    id: 16,
    category: "Pasta",
    name: {
        en: "Pesto Pasta",
        ar: "مكرونة بصوص البيستو"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnOKraKlbvXvOYgaAjF73njZj0cHB0whxwuA&s",
    time: "20 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Pasta", ar: "مكرونة" },
            quantity: "250 g"
        },
        {
            name: { en: "Basil Pesto", ar: "صوص بيستو" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Parmesan Cheese", ar: "جبنة بارميزان" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Cherry Tomatoes", ar: "طماطم شيري" },
            quantity: "1 cup"
        },
        {
            name: { en: "Olive Oil", ar: "زيت زيتون" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of pasta until tender.",
            "Cut 1 cup of cherry tomatoes in half.",
            "Heat 1 tablespoon of olive oil in a pan.",
            "Add the cherry tomatoes and cook for 3 minutes.",
            "Add 1/2 cup of pesto sauce.",
            "Add the cooked pasta and mix well.",
            "Add 1/2 cup of parmesan cheese.",
            "Serve warm."
        ],
        ar: [
            "تُسلق 250 جرام من المكرونة حتى تنضج.",
            "تُقطع كوب من طماطم الشيري إلى نصفين.",
            "يُسخن ملعقة كبيرة من زيت الزيتون في مقلاة.",
            "تُضاف طماطم الشيري وتُطهى لمدة 3 دقائق.",
            "يُضاف نصف كوب من صوص البيستو.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "يُضاف نصف كوب من جبنة البارميزان.",
            "تُقدم دافئة."
        ]
    }
},

{
    id: 17,
    category: "Pasta",
    name: {
        en: "Tuna Pasta",
        ar: "مكرونة بالتونة"
    },
    image:
        "https://www.budgetbytes.com/wp-content/uploads/2018/06/Creamy-Tuna-Pasta-with-Peas-and-Parmesan-bowl.jpg",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Pasta", ar: "مكرونة" },
            quantity: "250 g"
        },
        {
            name: { en: "Tuna", ar: "تونة" },
            quantity: "2 cans"
        },
        {
            name: { en: "Tomato Sauce", ar: "صلصة طماطم" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "2 cloves"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of pasta.",
            "Chop 1 onion and 2 cloves of garlic.",
            "Cook the onion and garlic until soft.",
            "Add 2 cans of tuna and mix well.",
            "Add 1.5 cups of tomato sauce.",
            "Simmer the sauce for 10 minutes.",
            "Add the cooked pasta and mix well.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 250 جرام من المكرونة.",
            "يُفرم بصلة وفصان من الثوم.",
            "يُطهى البصل والثوم حتى يصبحا طريين.",
            "تُضاف علبتان من التونة ويتم الخلط جيدًا.",
            "تُضاف كوب ونصف من صلصة الطماطم.",
            "يُترك الصوص على نار هادئة لمدة 10 دقائق.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 18,
    category: "Pasta",
    name: {
        en: "Shrimp Alfredo Pasta",
        ar: "مكرونة بالجمبري والألفريدو"
    },
    image:
        "https://www.lecremedelacrumb.com/wp-content/uploads/2022/01/cajun-shrimp-alfredo-pasta-15SM-8.jpg",
    time: "35 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Fettuccine Pasta", ar: "مكرونة فيتوتشيني" },
            quantity: "250 g"
        },
        {
            name: { en: "Shrimp", ar: "جمبري" },
            quantity: "300 g"
        },
        {
            name: { en: "Cooking Cream", ar: "كريمة طبخ" },
            quantity: "1 cup"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Parmesan Cheese", ar: "جبنة بارميزان" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of fettuccine pasta.",
            "Clean 300 g of shrimp.",
            "Cook the shrimp until pink and golden.",
            "Add 3 cloves of minced garlic.",
            "Add 1 cup of cooking cream.",
            "Add 1/2 cup of parmesan cheese.",
            "Add the cooked pasta and mix well.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 250 جرام من مكرونة الفيتوتشيني.",
            "يُنظف 300 جرام من الجمبري.",
            "يُطهى الجمبري حتى يصبح لونه ورديًا وذهبيًا.",
            "تُضاف 3 فصوص من الثوم المفروم.",
            "يُضاف كوب من كريمة الطبخ.",
            "يُضاف نصف كوب من جبنة البارميزان.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 19,
    category: "Pasta",
    name: {
        en: "Creamy Mushroom Pasta",
        ar: "مكرونة بالمشروم والكريمة"
    },
    image:
        "https://www.recipetineats.com/tachyon/2019/09/Creamy-Mushroom-Pasta_4.jpg",
    time: "30 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Pasta", ar: "مكرونة" },
            quantity: "250 g"
        },
        {
            name: { en: "Mushrooms", ar: "مشروم" },
            quantity: "200 g"
        },
        {
            name: { en: "Cooking Cream", ar: "كريمة طبخ" },
            quantity: "1 cup"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "2 cloves"
        },
        {
            name: { en: "Parmesan Cheese", ar: "جبنة بارميزان" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of pasta.",
            "Slice 200 g of mushrooms.",
            "Cook the mushrooms until golden.",
            "Add 2 cloves of minced garlic.",
            "Add 1 cup of cooking cream.",
            "Add 1/2 cup of parmesan cheese.",
            "Add the cooked pasta and mix well.",
            "Serve hot."
        ],
        ar: [
            "تُسلق 250 جرام من المكرونة.",
            "يُقطع 200 جرام من المشروم إلى شرائح.",
            "يُطهى المشروم حتى يصبح لونه ذهبيًا.",
            "يُضاف فصان من الثوم المفروم.",
            "يُضاف كوب من كريمة الطبخ.",
            "يُضاف نصف كوب من جبنة البارميزان.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 20,
    category: "Pasta",
    name: {
        en: "Tomato Basil Pasta",
        ar: "مكرونة بالطماطم والريحان"
    },
    image:
        "https://frommybowl.com/wp-content/uploads/2022/07/Spicy_Tomato_Basil_Pasta_Vegan_FromMyBowl-12.jpg",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Pasta", ar: "مكرونة" },
            quantity: "250 g"
        },
        {
            name: { en: "Fresh Tomatoes", ar: "طماطم طازجة" },
            quantity: "4 tomatoes"
        },
        {
            name: { en: "Fresh Basil", ar: "ريحان طازج" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "2 cloves"
        },
        {
            name: { en: "Olive Oil", ar: "زيت زيتون" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Parmesan Cheese", ar: "جبنة بارميزان" },
            quantity: "1/4 cup"
        }
    ],
    steps: {
        en: [
            "Boil 250 g of pasta until tender.",
            "Chop 4 fresh tomatoes.",
            "Heat 2 tablespoons of olive oil in a pan.",
            "Add 2 cloves of minced garlic.",
            "Add the chopped tomatoes and cook for 10 minutes.",
            "Add 1/2 cup of fresh basil.",
            "Add the cooked pasta and mix well.",
            "Top with 1/4 cup of parmesan cheese and serve."
        ],
        ar: [
            "تُسلق 250 جرام من المكرونة حتى تنضج.",
            "تُقطع 4 حبات من الطماطم الطازجة.",
            "يُسخن ملعقتان كبيرتان من زيت الزيتون في مقلاة.",
            "يُضاف فصان من الثوم المفروم.",
            "تُضاف الطماطم المقطعة وتُطهى لمدة 10 دقائق.",
            "يُضاف نصف كوب من الريحان الطازج.",
            "تُضاف المكرونة المسلوقة ويتم الخلط جيدًا.",
            "تُضاف ربع كوب من جبنة البارميزان على الوجه وتُقدم."
        ]
    }
},

{
    id: 21,
    category: "Pasta",
    name: {
        en: "Pasta Sandwich",
        ar: "سندوتشات المكرونة"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSV5hbCDwNQRr-8b8vNSy8t4Phj1OQ2xkxWDA&s",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Pasta", ar: "مكرونة" },
            quantity: "200 g"
        },
        {
            name: { en: "Mozzarella Cheese", ar: "جبنة موتزاريلا" },
            quantity: "1 cup"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Bell Pepper", ar: "فلفل ألوان" },
            quantity: "1 pepper"
        },
        {
            name: { en: "Sandwich Bread", ar: "عيش توست" },
            quantity: "4 slices"
        }
    ],
    steps: {
        en: [
            "Boil 200 g of pasta until tender.",
            "Mix the pasta with 1/2 cup of tomato sauce.",
            "Add 1 chopped bell pepper and mix well.",
            "Place the pasta mixture on a slice of sandwich bread.",
            "Add 1 cup of mozzarella cheese.",
            "Cover with another slice of bread.",
            "Toast the sandwich in a pan until golden and the cheese melts.",
            "Cut the sandwich in half and serve hot."
        ],
        ar: [
            "تُسلق 200 جرام من المكرونة حتى تنضج.",
            "تُخلط المكرونة مع نصف كوب من صوص الطماطم.",
            "يُضاف فلفل ألوان مقطع ويتم الخلط جيدًا.",
            "يوضع خليط المكرونة فوق شريحة من عيش التوست.",
            "تُضاف كوب من جبنة الموتزاريلا.",
            "تُغطى بشريحة أخرى من عيش التوست.",
            "يُحمص الساندوتش في مقلاة حتى يصبح ذهبيًا وتذوب الجبنة.",
            "يُقطع الساندوتش إلى نصفين ويُقدم ساخنًا."
        ]
    }
},


    /* =========================================================
       MAIN DISHES
    ========================================================= */

    {
    id: 22,
    category: "Main Dishes",
    name: {
        en: "Margherita Pizza",
        ar: "بيتزا مارجريتا"
    },
    image:
        "https://uk.ooni.com/cdn/shop/articles/20220211142645-margherita-9920_e41233d5-dcec-461c-b07e-03245f031dfe.jpg?v=1737105431&width=1080",
    time: "50 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "3 cups"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "1 cup"
        },
        {
            name: { en: "Mozzarella", ar: "موتزاريلا" },
            quantity: "200 g"
        },
        {
            name: { en: "Yeast", ar: "خميرة" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Mix 3 cups of flour with 1 tbsp of yeast.",
            "Add warm water gradually and knead the dough.",
            "Let the dough rest for 45 minutes.",
            "Spread 1 cup of tomato sauce over the dough.",
            "Add 200 g of mozzarella cheese.",
            "Bake until the crust becomes golden."
        ],
        ar: [
            "يُخلط 3 أكواب من الدقيق مع ملعقة كبيرة من الخميرة.",
            "يُضاف الماء الدافئ تدريجيًا ويتم عجن العجينة.",
            "تُترك العجينة ترتاح لمدة 45 دقيقة.",
            "يُفرد كوب من صوص الطماطم فوق العجينة.",
            "تُضاف 200 جرام من الموتزاريلا.",
            "تُخبز البيتزا حتى يصبح العجين ذهبيًا."
        ]
    }
},

{
    id: 23,
    category: "Main Dishes",
    name: {
        en: "Chicken Shawarma",
        ar: "شاورما الفراخ"
    },
    image:
        "https://foxeslovelemons.com/wp-content/uploads/2023/06/Chicken-Shawarma-8.jpg",
    time: "40 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Chicken Breast", ar: "صدور فراخ" },
            quantity: "500 g"
        },
        {
            name: { en: "Yogurt", ar: "زبادي" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Lemon Juice", ar: "عصير ليمون" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Shawarma Spices", ar: "بهارات شاورما" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Cut 500 g of chicken breast into thin strips.",
            "Mix the chicken with 1/2 cup of yogurt, garlic, and lemon juice.",
            "Add 1 tbsp of shawarma spices and mix well.",
            "Marinate the chicken for at least 30 minutes.",
            "Cook the chicken in a hot pan until golden and fully cooked.",
            "Serve with bread, vegetables, and garlic sauce."
        ],
        ar: [
            "تُقطع 500 جرام من صدور الفراخ إلى شرائح رفيعة.",
            "تُخلط الفراخ مع نصف كوب من الزبادي والثوم وعصير الليمون.",
            "تُضاف ملعقة كبيرة من بهارات الشاورما ويتم الخلط جيدًا.",
            "تُترك الفراخ في التتبيلة لمدة 30 دقيقة على الأقل.",
            "تُطهى الفراخ في مقلاة ساخنة حتى يصبح لونها ذهبيًا وتنضج تمامًا.",
            "تُقدم مع العيش والخضروات وصوص الثوم."
        ]
    }
},

{
    id: 24,
    category: "Main Dishes",
    name: {
        en: "Chicken Biryani",
        ar: "برياني الفراخ"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv-mW5pElUpoE8VmiYxI7L5ox4CnwLKhEkeA&s",
    time: "60 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Basmati Rice", ar: "أرز بسمتي" },
            quantity: "2 cups"
        },
        {
            name: { en: "Chicken", ar: "فراخ" },
            quantity: "500 g"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "2 onions"
        },
        {
            name: { en: "Tomato", ar: "طماطم" },
            quantity: "2 tomatoes"
        },
        {
            name: { en: "Biryani Spices", ar: "بهارات برياني" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Wash 2 cups of basmati rice and soak for 20 minutes.",
            "Cut 500 g of chicken into medium pieces.",
            "Cook 2 chopped onions until golden.",
            "Add the chicken, tomatoes, and biryani spices.",
            "Cook until the chicken is almost done.",
            "Add the soaked rice and enough water.",
            "Cover and cook on low heat until the rice is tender."
        ],
        ar: [
            "يُغسل كوبان من الأرز البسمتي ويُنقع لمدة 20 دقيقة.",
            "تُقطع 500 جرام من الفراخ إلى قطع متوسطة.",
            "يُطهى بصلتان مفرومتان حتى يصبح لونهما ذهبيًا.",
            "تُضاف الفراخ والطماطم وبهارات البرياني.",
            "تُطهى المكونات حتى تقترب الفراخ من النضج.",
            "يُضاف الأرز المنقوع وكمية مناسبة من الماء.",
            "يُغطى الوعاء ويُطهى على نار هادئة حتى ينضج الأرز."
        ]
    }
},

{
    id: 25,
    category: "Main Dishes",
    name: {
        en: "Beef Burger",
        ar: "برجر لحم"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_2Evgu-K4Rqq9Vb9EHXT9BJkRYtoszlIHSQ&s",
    time: "30 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Ground Beef", ar: "لحم مفروم" },
            quantity: "500 g"
        },
        {
            name: { en: "Burger Buns", ar: "خبز برجر" },
            quantity: "4 buns"
        },
        {
            name: { en: "Cheddar Cheese", ar: "جبنة شيدر" },
            quantity: "4 slices"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Lettuce", ar: "خس" },
            quantity: "4 leaves"
        }
    ],
    steps: {
        en: [
            "Divide 500 g of ground beef into 4 equal portions.",
            "Shape each portion into a burger patty.",
            "Season the patties with salt and pepper.",
            "Cook the patties in a hot pan or grill.",
            "Add a slice of cheddar cheese to each patty.",
            "Toast the burger buns lightly.",
            "Assemble the burgers with lettuce, onion, and sauce."
        ],
        ar: [
            "يُقسم 500 جرام من اللحم المفروم إلى 4 أجزاء متساوية.",
            "تُشكل كل قطعة على شكل قرص برجر.",
            "تُتبل قطع البرجر بالملح والفلفل.",
            "تُطهى قطع البرجر في مقلاة ساخنة أو على الشواية.",
            "تُضاف شريحة من جبنة الشيدر إلى كل قطعة.",
            "يُحمص خبز البرجر قليلًا.",
            "تُجهز الساندوتشات بالخس والبصل والصوص."
        ]
    }
},

{
    id: 26,
    category: "Main Dishes",
    name: {
        en: "Chicken Fajitas",
        ar: "فاهيتا الفراخ"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcHg5W2xmfftbw-MP7gSAD1eZJsRSMvQpXQw&s",
    time: "35 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Chicken Breast", ar: "صدور فراخ" },
            quantity: "400 g"
        },
        {
            name: { en: "Bell Peppers", ar: "فلفل ألوان" },
            quantity: "2 peppers"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Fajita Seasoning", ar: "بهارات فاهيتا" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Tortilla Bread", ar: "خبز تورتيلا" },
            quantity: "4 pieces"
        }
    ],
    steps: {
        en: [
            "Cut 400 g of chicken breast into thin strips.",
            "Slice 2 bell peppers and 1 onion.",
            "Season the chicken with fajita seasoning.",
            "Cook the chicken in a hot pan until golden.",
            "Add the peppers and onion.",
            "Cook until the vegetables become tender.",
            "Serve the fajita mixture inside warm tortilla bread."
        ],
        ar: [
            "تُقطع 400 جرام من صدور الفراخ إلى شرائح رفيعة.",
            "يُقطع 2 فلفل ألوان وبصلة إلى شرائح.",
            "تُتبل الفراخ بملعقة كبيرة من بهارات الفاهيتا.",
            "تُطهى الفراخ في مقلاة ساخنة حتى يصبح لونها ذهبيًا.",
            "يُضاف الفلفل والبصل.",
            "تُطهى المكونات حتى تصبح الخضروات طرية.",
            "تُقدم الفاهيتا داخل خبز التورتيلا الدافئ."
        ]
    }
},

{
    id: 27,
    category: "Main Dishes",
    name: {
        en: "Beef Steak",
        ar: "ستيك اللحم"
    },
    image:
        "https://cdn.prod.website-files.com/689ee9a10ff9618ade3a3139/6937d423b8e7b3a5cb3d7914_Pan-Seared%20Beef%20Steak%20on%20Spelt%20Toast%20with%20Balsamic%20Glaze.webp",
    time: "25 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Beef Steak", ar: "شرائح لحم" },
            quantity: "2 pieces"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Black Pepper", ar: "فلفل أسود" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Rosemary", ar: "روزماري" },
            quantity: "1 sprig"
        }
    ],
    steps: {
        en: [
            "Season 2 pieces of steak with salt and black pepper.",
            "Heat a pan over high heat.",
            "Add the steaks and sear both sides.",
            "Add 2 tablespoons of butter, garlic, and rosemary.",
            "Cook until the steak reaches the desired doneness.",
            "Let the steak rest for 5 minutes before serving."
        ],
        ar: [
            "تُتبل قطعتان من الستيك بالملح والفلفل الأسود.",
            "تُسخن مقلاة على نار عالية.",
            "توضع قطع الستيك وتُحمر من الجانبين.",
            "تُضاف ملعقتان كبيرتان من الزبدة والثوم والروزماري.",
            "يُطهى الستيك حتى يصل لدرجة النضج المطلوبة.",
            "يُترك الستيك يرتاح لمدة 5 دقائق قبل التقديم."
        ]
    }
},

{
    id: 28,
    category: "Main Dishes",
    name: {
        en: "Chicken Parmesan",
        ar: "فراخ بالبارميزان"
    },
    image:
        "https://www.glitterandgraze.com/wp-content/uploads/2023/06/Untitled-design-23_auto_x2-1-scaled.jpg",
    time: "45 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Chicken Breast", ar: "صدور فراخ" },
            quantity: "400 g"
        },
        {
            name: { en: "Breadcrumbs", ar: "بقسماط" },
            quantity: "1 cup"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "1 cup"
        },
        {
            name: { en: "Mozzarella", ar: "موتزاريلا" },
            quantity: "1 cup"
        },
        {
            name: { en: "Parmesan", ar: "بارميزان" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Cut 400 g of chicken breast into thin pieces.",
            "Coat the chicken with breadcrumbs.",
            "Fry or bake the chicken until golden.",
            "Place the chicken in a baking dish.",
            "Add 1 cup of tomato sauce.",
            "Top with mozzarella and parmesan cheese.",
            "Bake at 190°C until the cheese melts and becomes golden."
        ],
        ar: [
            "تُقطع 400 جرام من صدور الفراخ إلى قطع رفيعة.",
            "تُغطى قطع الفراخ بالبقسماط.",
            "تُقلى أو تُخبز الفراخ حتى يصبح لونها ذهبيًا.",
            "توضع الفراخ في صينية للخبز.",
            "يُضاف كوب من صوص الطماطم.",
            "تُضاف الموتزاريلا والبارميزان على الوجه.",
            "تُخبز على درجة حرارة 190 حتى تذوب الجبنة ويصبح لونها ذهبيًا."
        ]
    }
},

{
    id: 29,
    category: "Main Dishes",
    name: {
        en: "Chicken Kebab",
        ar: "كباب الفراخ"
    },
    image:
        "https://theflavoursofkitchen.com/wp-content/uploads/2024/05/Grilled-Chicken-Kebab-6.jpg",
    time: "40 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Chicken Breast", ar: "صدور فراخ" },
            quantity: "500 g"
        },
        {
            name: { en: "Bell Pepper", ar: "فلفل ألوان" },
            quantity: "2 peppers"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Yogurt", ar: "زبادي" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Kebab Spices", ar: "بهارات كباب" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Cut 500 g of chicken breast into cubes.",
            "Mix the chicken with 1/2 cup of yogurt and kebab spices.",
            "Marinate the chicken for at least 30 minutes.",
            "Cut the peppers and onion into large pieces.",
            "Thread the chicken, peppers, and onion onto skewers.",
            "Grill the kebabs until fully cooked and golden.",
            "Serve hot with rice or bread."
        ],
        ar: [
            "تُقطع 500 جرام من صدور الفراخ إلى مكعبات.",
            "تُخلط الفراخ مع نصف كوب من الزبادي وبهارات الكباب.",
            "تُترك الفراخ في التتبيلة لمدة 30 دقيقة على الأقل.",
            "يُقطع الفلفل والبصل إلى قطع كبيرة.",
            "تُرص الفراخ والفلفل والبصل في أسياخ.",
            "تُشوى الأسياخ حتى تنضج الفراخ ويصبح لونها ذهبيًا.",
            "تُقدم ساخنة مع الأرز أو العيش."
        ]
    }
},

{
    id: 30,
    category: "Main Dishes",
    name: {
        en: "Chicken Tikka",
        ar: "تشيكن تيكا"
    },
    image:
        "https://www.whiskaffair.com/wp-content/uploads/2020/06/Chicken-Tikka-2-3.jpg",
    time: "45 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Chicken Breast", ar: "صدور فراخ" },
            quantity: "500 g"
        },
        {
            name: { en: "Yogurt", ar: "زبادي" },
            quantity: "1 cup"
        },
        {
            name: { en: "Lemon Juice", ar: "عصير ليمون" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Tikka Spices", ar: "بهارات تيكا" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Cut 500 g of chicken breast into cubes.",
            "Mix 1 cup of yogurt with lemon juice, garlic, and tikka spices.",
            "Add the chicken and coat it well with the marinade.",
            "Marinate the chicken for at least 1 hour.",
            "Place the chicken pieces on skewers.",
            "Grill or bake until fully cooked and slightly charred.",
            "Serve with rice, bread, or salad."
        ],
        ar: [
            "تُقطع 500 جرام من صدور الفراخ إلى مكعبات.",
            "يُخلط كوب من الزبادي مع عصير الليمون والثوم وبهارات التيكا.",
            "تُضاف الفراخ وتُغطى جيدًا بالتتبيلة.",
            "تُترك الفراخ في التتبيلة لمدة ساعة على الأقل.",
            "توضع قطع الفراخ في أسياخ.",
            "تُشوى أو تُخبز حتى تنضج تمامًا ويصبح لونها محمرًا.",
            "تُقدم مع الأرز أو العيش أو السلطة."
        ]
    }
},

{
    id: 31,
    category: "Main Dishes",
    name: {
        en: "Beef Kofta",
        ar: "كفتة لحم"
    },
    image:
        "https://images.themodernproper.com/production/posts/2020/Beef-Kofta-12.jpg?w=1200&h=1200&q=60&fm=jpg&fit=crop&dm=1683266321&s=51d6a810051f11ed9a22ea54dd0bba1f",
    time: "40 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Ground Beef", ar: "لحم مفروم" },
            quantity: "500 g"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Parsley", ar: "بقدونس" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Kofta Spices", ar: "بهارات كفتة" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Breadcrumbs", ar: "بقسماط" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Mix 500 g of ground beef with 1 finely chopped onion.",
            "Add 1/2 cup of chopped parsley.",
            "Add 1 tablespoon of kofta spices and 1/2 cup of breadcrumbs.",
            "Mix all ingredients until well combined.",
            "Shape the mixture into kofta fingers.",
            "Grill the kofta until browned and fully cooked.",
            "Serve hot with rice, bread, or salad."
        ],
        ar: [
            "يُخلط 500 جرام من اللحم المفروم مع بصلة مفرومة ناعمًا.",
            "يُضاف نصف كوب من البقدونس المفروم.",
            "تُضاف ملعقة كبيرة من بهارات الكفتة ونصف كوب من البقسماط.",
            "تُخلط جميع المكونات حتى تتجانس.",
            "تُشكل الكفتة على هيئة أصابع.",
            "تُشوى الكفتة حتى يصبح لونها بنيًا وتنضج تمامًا.",
            "تُقدم ساخنة مع الأرز أو العيش أو السلطة."
        ]
    }
},

    /* =========================================================
       BREAKFAST
    ========================================================= */

    {
    id: 32,
    category: "Breakfast",
    name: {
        en: "Fluffy Pancakes",
        ar: "بان كيك هش"
    },
    image:
        "https://twoplaidaprons.com/wp-content/uploads/2022/11/Japanese-souffle-pancake-thumbnail.jpg)",
    time: "20 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Mix 1.5 cups of flour with 2 tbsp of sugar.",
            "Add 2 eggs and 1 cup of milk.",
            "Whisk until the batter becomes smooth.",
            "Heat a non-stick pan.",
            "Pour a small amount of batter.",
            "Cook both sides until golden."
        ],
        ar: [
            "يُخلط كوب ونصف من الدقيق مع ملعقتين كبيرتين من السكر.",
            "تُضاف بيضتان وكوب من اللبن.",
            "يُخفق الخليط حتى يصبح ناعمًا.",
            "تُسخن مقلاة غير لاصقة.",
            "تُوضع كمية صغيرة من الخليط.",
            "يُطهى الجانبان حتى يصبح لونهما ذهبيًا."
        ]
    }
},

{
    id: 33,
    category: "Breakfast",
    name: {
        en: "French Toast",
        ar: "فرنش توست"
    },
    image:
        "https://www.lanascooking.com/wp-content/uploads/2009/03/easy-french-toast-1200-feature-2025.jpg",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Bread", ar: "عيش توست" },
            quantity: "4 slices"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Cinnamon", ar: "قرفة" },
            quantity: "1/2 tsp"
        }
    ],
    steps: {
        en: [
            "Whisk 2 eggs with 1/2 cup of milk.",
            "Add 1 tbsp of sugar and 1/2 tsp of cinnamon.",
            "Dip each slice of bread into the mixture.",
            "Heat a non-stick pan with a little butter.",
            "Cook the bread on both sides until golden.",
            "Serve warm with honey or fresh fruit."
        ],
        ar: [
            "يُخفق بيضتان مع نصف كوب من اللبن.",
            "تُضاف ملعقة كبيرة من السكر ونصف ملعقة صغيرة من القرفة.",
            "تُغمس كل شريحة من التوست في الخليط.",
            "تُسخن مقلاة غير لاصقة مع قليل من الزبدة.",
            "يُطهى التوست من الجانبين حتى يصبح ذهبيًا.",
            "يُقدم دافئًا مع العسل أو الفاكهة الطازجة."
        ]
    }
},

{
    id: 34,
    category: "Breakfast",
    name: {
        en: "Cheese Omelette",
        ar: "أومليت بالجبنة"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQwjsBdLmSOhXF2V7sv-v113Zg4jlWiAHb9w&s",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "3 eggs"
        },
        {
            name: { en: "Cheddar Cheese", ar: "جبنة شيدر" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Black Pepper", ar: "فلفل أسود" },
            quantity: "1/4 tsp"
        }
    ],
    steps: {
        en: [
            "Crack 3 eggs into a bowl.",
            "Add 2 tbsp of milk and black pepper.",
            "Whisk the eggs until well combined.",
            "Melt 1 tbsp of butter in a pan.",
            "Pour the egg mixture into the pan.",
            "Add 1/2 cup of cheddar cheese.",
            "Fold the omelette and cook until the cheese melts.",
            "Serve hot."
        ],
        ar: [
            "يُكسر 3 بيضات في وعاء.",
            "يُضاف ملعقتان كبيرتان من اللبن والفلفل الأسود.",
            "يُخفق البيض جيدًا.",
            "تُذاب ملعقة كبيرة من الزبدة في مقلاة.",
            "يُصب خليط البيض في المقلاة.",
            "تُضاف نصف كوب من جبنة الشيدر.",
            "تُطوى الأومليت وتُطهى حتى تذوب الجبنة.",
            "تُقدم ساخنة."
        ]
    }
},

{
    id: 35,
    category: "Breakfast",
    name: {
        en: "Egg and Cheese Sandwich",
        ar: "ساندوتش البيض والجبنة"
    },
    image:
        "https://www.allrecipes.com/thmb/BthYuq8uccZrfpMz2SDhZnlo1Ew=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/bacon-egg-and-cheese-sandwich-recipe-7557506Lela2x1-129ec1b334c54b12a9a3c7a423de1b13.jpg",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Toast Bread", ar: "عيش توست" },
            quantity: "2 slices"
        },
        {
            name: { en: "Cheddar Cheese", ar: "جبنة شيدر" },
            quantity: "2 slices"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Tomato", ar: "طماطم" },
            quantity: "1 tomato"
        }
    ],
    steps: {
        en: [
            "Beat 2 eggs in a bowl.",
            "Melt 1 tbsp of butter in a pan.",
            "Cook the eggs until fully set.",
            "Toast 2 slices of bread.",
            "Place the eggs and 2 slices of cheddar cheese on the bread.",
            "Add sliced tomato.",
            "Close the sandwich and serve warm."
        ],
        ar: [
            "يُخفق بيضتان في وعاء.",
            "تُذاب ملعقة كبيرة من الزبدة في مقلاة.",
            "يُطهى البيض حتى ينضج تمامًا.",
            "يُحمص شريحتان من التوست.",
            "يوضع البيض وشريحتان من جبنة الشيدر على التوست.",
            "تُضاف شرائح الطماطم.",
            "يُغلق الساندوتش ويُقدم دافئًا."
        ]
    }
},

{
    id: 36,
    category: "Breakfast",
    name: {
        en: "Avocado Toast",
        ar: "توست الأفوكادو"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRc9AIvAc6dkD5GTVhVASi91F4Jc4n7AbOFhw&s",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Avocado", ar: "أفوكادو" },
            quantity: "1 avocado"
        },
        {
            name: { en: "Toast Bread", ar: "عيش توست" },
            quantity: "2 slices"
        },
        {
            name: { en: "Lemon Juice", ar: "عصير ليمون" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Black Pepper", ar: "فلفل أسود" },
            quantity: "1/4 tsp"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        }
    ],
    steps: {
        en: [
            "Mash 1 avocado in a bowl.",
            "Add 1 tbsp of lemon juice and black pepper.",
            "Toast 2 slices of bread.",
            "Spread the mashed avocado over the toast.",
            "Cook 1 egg according to your preference.",
            "Place the egg on top of the avocado toast.",
            "Serve immediately."
        ],
        ar: [
            "يُهرس ثمرة أفوكادو في وعاء.",
            "يُضاف ملعقة كبيرة من عصير الليمون والفلفل الأسود.",
            "يُحمص شريحتان من التوست.",
            "يُفرد الأفوكادو المهروس فوق التوست.",
            "تُطهى بيضة حسب الرغبة.",
            "توضع البيضة فوق توست الأفوكادو.",
            "يُقدم فورًا."
        ]
    }
},

{
    id: 37,
    category: "Breakfast",
    name: {
        en: "Egg Shakshuka",
        ar: "شكشوكة البيض"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl9slwABGGb3xZn9QCxZCZZPZMRsmVYbJEzA&s",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "4 eggs"
        },
        {
            name: { en: "Tomatoes", ar: "طماطم" },
            quantity: "4 tomatoes"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Bell Pepper", ar: "فلفل ألوان" },
            quantity: "1 pepper"
        },
        {
            name: { en: "Olive Oil", ar: "زيت زيتون" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Chop 1 onion, 4 tomatoes, and 1 bell pepper.",
            "Heat 2 tbsp of olive oil in a pan.",
            "Cook the onion and bell pepper until soft.",
            "Add the chopped tomatoes and cook for 10 minutes.",
            "Make 4 small spaces in the sauce.",
            "Crack 4 eggs into the spaces.",
            "Cover the pan and cook until the eggs are set.",
            "Serve hot with bread."
        ],
        ar: [
            "تُقطع بصلة و4 حبات من الطماطم وفلفل ألوان.",
            "يُسخن ملعقتان كبيرتان من زيت الزيتون في مقلاة.",
            "يُطهى البصل والفلفل حتى يصبحا طريين.",
            "تُضاف الطماطم المقطعة وتُطهى لمدة 10 دقائق.",
            "تُعمل 4 فراغات صغيرة في الصوص.",
            "تُكسر 4 بيضات داخل الفراغات.",
            "تُغطى المقلاة ويُطهى البيض حتى ينضج.",
            "تُقدم ساخنة مع العيش."
        ]
    }
},

{
    id: 38,
    category: "Breakfast",
    name: {
        en: "French Omelette",
        ar: "أومليت فرنسي"
    },
    image:
        "https://www.simplyrecipes.com/thmb/R7uBtV4L6cyk8OU_EWiyFraQpUo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Simply-Recipes-French-Omlette-LEAD-09-51227dc02fe84b0fa97117931771f268.jpg",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "3 eggs"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Cheese", ar: "جبنة" },
            quantity: "1/4 cup"
        }
    ],
    steps: {
        en: [
            "Whisk 3 eggs with 1 tbsp of milk.",
            "Melt 1 tbsp of butter in a non-stick pan.",
            "Pour the eggs into the pan.",
            "Cook gently while stirring the edges.",
            "Add 1/4 cup of cheese.",
            "Fold the omelette and cook for another minute.",
            "Serve immediately."
        ],
        ar: [
            "يُخفق 3 بيضات مع ملعقة كبيرة من اللبن.",
            "تُذاب ملعقة كبيرة من الزبدة في مقلاة غير لاصقة.",
            "يُصب البيض في المقلاة.",
            "يُطهى البيض بهدوء مع تحريك الأطراف.",
            "تُضاف ربع كوب من الجبنة.",
            "تُطوى الأومليت وتُطهى لمدة دقيقة أخرى.",
            "تُقدم فورًا."
        ]
    }
},

{
    id: 39,
    category: "Breakfast",
    name: {
        en: "French Crepes",
        ar: "كريب حلو"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4xIuQuA9UR2AxfZMQE7SVYmXe7wU23xXH9w&s",
    time: "25 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "1 cup"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Vanilla", ar: "فانيليا" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Mix 1 cup of flour with 2 tbsp of sugar.",
            "Add 2 eggs, 1 cup of milk, and 1 tsp of vanilla.",
            "Whisk until the batter becomes smooth.",
            "Heat a non-stick pan.",
            "Pour a thin layer of batter into the pan.",
            "Cook both sides until lightly golden.",
            "Fill with chocolate, honey, or fresh fruit.",
            "Fold and serve."
        ],
        ar: [
            "يُخلط كوب من الدقيق مع ملعقتين كبيرتين من السكر.",
            "تُضاف بيضتان وكوب من اللبن وملعقة صغيرة من الفانيليا.",
            "يُخفق الخليط حتى يصبح ناعمًا.",
            "تُسخن مقلاة غير لاصقة.",
            "تُوضع طبقة رقيقة من الخليط في المقلاة.",
            "يُطهى الجانبان حتى يصبح لونهما ذهبيًا فاتحًا.",
            "يُحشى بالشوكولاتة أو العسل أو الفاكهة الطازجة.",
            "يُطوى ويُقدم."
        ]
    }
},

{
    id: 40,
    category: "Breakfast",
    name: {
        en: "Foul with Olive Oil",
        ar: "فول بالزيت"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQl5JeRRxIYOFU5FSDUPH0VvOejr7KpgM35A&s",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Fava Beans", ar: "فول مدمس" },
            quantity: "2 cups"
        },
        {
            name: { en: "Olive Oil", ar: "زيت زيتون" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Lemon Juice", ar: "عصير ليمون" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "1 clove"
        },
        {
            name: { en: "Cumin", ar: "كمون" },
            quantity: "1/2 tsp"
        }
    ],
    steps: {
        en: [
            "Heat 2 cups of fava beans in a saucepan.",
            "Add 1 minced garlic clove.",
            "Add 2 tbsp of lemon juice.",
            "Season with 1/2 tsp of cumin.",
            "Mix well and cook for 5 minutes.",
            "Add 2 tbsp of olive oil.",
            "Serve hot with bread."
        ],
        ar: [
            "يُسخن كوبان من الفول المدمس في وعاء.",
            "يُضاف فص من الثوم المفروم.",
            "تُضاف ملعقتان كبيرتان من عصير الليمون.",
            "يُتبل بنصف ملعقة صغيرة من الكمون.",
            "تُخلط المكونات وتُطهى لمدة 5 دقائق.",
            "تُضاف ملعقتان كبيرتان من زيت الزيتون.",
            "يُقدم ساخنًا مع العيش."
        ]
    }
},

{
    id: 41,
    category: "Breakfast",
    name: {
        en: "French Toast with Banana",
        ar: "فرنش توست بالموز"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiGxFeMpr4X-c4gugM8IK9PZbwieo3fd3kqw&s",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Toast Bread", ar: "عيش توست" },
            quantity: "4 slices"
        },
        {
            name: { en: "Eggs", ar: "بيض" },
            quantity: "2 eggs"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Banana", ar: "موز" },
            quantity: "2 bananas"
        },
        {
            name: { en: "Honey", ar: "عسل" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Whisk 2 eggs with 1/2 cup of milk.",
            "Dip 4 slices of toast into the egg mixture.",
            "Cook the toast on both sides until golden.",
            "Slice 2 bananas.",
            "Place the banana slices over the French toast.",
            "Drizzle with 2 tbsp of honey.",
            "Serve warm."
        ],
        ar: [
            "يُخفق بيضتان مع نصف كوب من اللبن.",
            "تُغمس 4 شرائح من التوست في خليط البيض.",
            "يُطهى التوست من الجانبين حتى يصبح ذهبيًا.",
            "يُقطع موزتان إلى شرائح.",
            "توضع شرائح الموز فوق الفرنش توست.",
            "يُضاف ملعقتان كبيرتان من العسل.",
            "يُقدم دافئًا."
        ]
    }
},

{
    id: 42,
    category: "Breakfast",
    name: {
        en: "Taameya",
        ar: "طعمية"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5nRiok8Zq6DHmQiTOGj6Qv-s-Bqad5IWlww&s",
    time: "40 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Fava Beans", ar: "فول مدشوش" },
            quantity: "2 cups"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Parsley", ar: "بقدونس" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Coriander", ar: "كزبرة خضراء" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Soak 2 cups of peeled fava beans in water overnight.",
            "Drain the beans well.",
            "Blend the beans with 1 onion, 3 garlic cloves, parsley, and coriander.",
            "Add salt, cumin, and spices.",
            "Shape the mixture into small patties.",
            "Heat oil in a deep pan.",
            "Fry the patties until golden and crispy.",
            "Serve hot with bread and vegetables."
        ],
        ar: [
            "انقعي كوبين من الفول المدشوش في الماء طوال الليل.",
            "صفي الفول جيدًا.",
            "اطحني الفول مع بصلة و3 فصوص من الثوم والبقدونس والكزبرة.",
            "أضيفي الملح والكمون والتوابل.",
            "شكلي الخليط إلى أقراص صغيرة.",
            "سخني الزيت في مقلاة عميقة.",
            "اقلي الأقراص حتى تصبح ذهبية ومقرمشة.",
            "قدميها ساخنة مع العيش والخضروات."
        ]
    }
},


    /* =========================================================
       PASTRIES
    ========================================================= */

    {
    id: 43,
    category: "Pastries",
    name: {
        en: "Cinnamon Rolls",
        ar: "رولات القرفة"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiH-Ti-CeZAYnOzK3MxEXNoVX-jjB6O3Pqig&s",
    time: "60 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "3 cups"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Cinnamon", ar: "قرفة" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "80 g"
        }
    ],
    steps: {
        en: [
            "Mix 3 cups of flour with 1/2 cup of sugar.",
            "Add 1 cup of warm milk and knead the dough.",
            "Let the dough rest for 45 minutes.",
            "Roll the dough into a rectangle.",
            "Spread 80 g of butter over the dough.",
            "Sprinkle 2 tbsp of cinnamon.",
            "Roll and cut into pieces.",
            "Bake at 180°C until golden."
        ],
        ar: [
            "يُخلط 3 أكواب من الدقيق مع نصف كوب من السكر.",
            "يُضاف كوب من اللبن الدافئ ويتم عجن العجينة.",
            "تُترك العجينة ترتاح لمدة 45 دقيقة.",
            "تُفرد العجينة على شكل مستطيل.",
            "تُدهن 80 جرامًا من الزبدة على العجينة.",
            "تُرش ملعقتان كبيرتان من القرفة.",
            "تُلف العجينة وتُقطع إلى قطع.",
            "تُخبز على درجة حرارة 180 حتى يصبح لونها ذهبيًا."
        ]
    }
},

{
    id: 44,
    category: "Pastries",
    name: {
        en: "Chocolate Croissants",
        ar: "كرواسون بالشوكولاتة"
    },
    image:
        "https://www.thecookierookie.com/wp-content/uploads/2017/05/sheet-pan-chocolate-croissants-3-of-10-1.jpg",
    time: "50 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "500 g"
        },
        {
            name: { en: "Chocolate", ar: "شوكولاتة" },
            quantity: "150 g"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "50 g"
        }
    ],
    steps: {
        en: [
            "Roll out 500 g of puff pastry into a thin sheet.",
            "Cut the dough into triangles.",
            "Place a piece of chocolate at the wide end of each triangle.",
            "Roll each triangle into a croissant shape.",
            "Brush the croissants with 1 beaten egg.",
            "Place them on a baking tray.",
            "Bake at 190°C until golden and flaky."
        ],
        ar: [
            "تُفرد 500 جرام من عجينة البف باستري إلى طبقة رقيقة.",
            "تُقطع العجينة إلى مثلثات.",
            "توضع قطعة من الشوكولاتة في الطرف العريض لكل مثلث.",
            "تُلف المثلثات على شكل كرواسون.",
            "تُدهن الكرواسونات ببيضة مخفوقة.",
            "توضع في صينية للخبز.",
            "تُخبز على درجة حرارة 190 حتى تصبح ذهبية وهشة."
        ]
    }
},

{
    id: 45,
    category: "Pastries",
    name: {
        en: "Apple Turnovers",
        ar: "فطائر التفاح"
    },
    image:
        "https://preppykitchen.com/wp-content/uploads/2020/08/Apple-turnover-recipe-1.jpg",
    time: "45 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "400 g"
        },
        {
            name: { en: "Apples", ar: "تفاح" },
            quantity: "3 apples"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "3 tbsp"
        },
        {
            name: { en: "Cinnamon", ar: "قرفة" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        }
    ],
    steps: {
        en: [
            "Peel and chop 3 apples into small pieces.",
            "Mix the apples with 3 tbsp of sugar and 1 tsp of cinnamon.",
            "Cut the puff pastry into squares.",
            "Place the apple mixture in the center of each square.",
            "Fold the pastry into triangles and seal the edges.",
            "Brush with 1 beaten egg.",
            "Bake at 190°C until golden."
        ],
        ar: [
            "يُقشر 3 تفاحات وتُقطع إلى قطع صغيرة.",
            "تُخلط التفاحات مع 3 ملاعق كبيرة من السكر وملعقة صغيرة من القرفة.",
            "تُقطع عجينة البف باستري إلى مربعات.",
            "يوضع خليط التفاح في منتصف كل مربع.",
            "تُطوى العجينة على شكل مثلث وتُغلق الأطراف.",
            "تُدهن ببيضة مخفوقة.",
            "تُخبز على درجة حرارة 190 حتى يصبح لونها ذهبيًا."
        ]
    }
},

{
    id: 46,
    category: "Pastries",
    name: {
        en: "Cheese Danish",
        ar: "دانش بالجبنة"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThlV8WexXvaTd3oEsqnmCkxX6A0uU8tInEKQ&s",
    time: "40 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "400 g"
        },
        {
            name: { en: "Cream Cheese", ar: "جبنة كريمي" },
            quantity: "200 g"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "3 tbsp"
        },
        {
            name: { en: "Vanilla", ar: "فانيليا" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        }
    ],
    steps: {
        en: [
            "Mix 200 g of cream cheese with 3 tbsp of sugar.",
            "Add 1 tsp of vanilla and mix well.",
            "Cut the puff pastry into squares.",
            "Place the cheese mixture in the center.",
            "Fold the edges of the pastry around the filling.",
            "Brush the pastry with beaten egg.",
            "Bake at 190°C until golden."
        ],
        ar: [
            "تُخلط 200 جرام من الجبنة الكريمي مع 3 ملاعق كبيرة من السكر.",
            "تُضاف ملعقة صغيرة من الفانيليا ويتم الخلط جيدًا.",
            "تُقطع عجينة البف باستري إلى مربعات.",
            "يوضع خليط الجبنة في المنتصف.",
            "تُطوى أطراف العجينة حول الحشوة.",
            "تُدهن العجينة بالبيض المخفوق.",
            "تُخبز على درجة حرارة 190 حتى تصبح ذهبية."
        ]
    }
},

{
    id: 47,
    category: "Pastries",
    name: {
        en: "Chocolate Puff Pastry",
        ar: "بف باستري بالشوكولاتة"
    },
    image:
        "https://i0.wp.com/nourishingamy.com/wp-content/uploads/2022/01/Chocolate-Puff-Pastry-Hearts-1.jpg?resize=683%2C1024&ssl=1",
    time: "35 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "400 g"
        },
        {
            name: { en: "Chocolate Spread", ar: "كريمة شوكولاتة" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        },
        {
            name: { en: "Powdered Sugar", ar: "سكر بودرة" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Roll out 400 g of puff pastry.",
            "Spread 1/2 cup of chocolate spread over the pastry.",
            "Fold the pastry and cut it into small pieces.",
            "Place the pieces on a baking tray.",
            "Brush with 1 beaten egg.",
            "Bake at 190°C until golden and crispy.",
            "Sprinkle with powdered sugar before serving."
        ],
        ar: [
            "تُفرد 400 جرام من عجينة البف باستري.",
            "تُدهن نصف كوب من كريمة الشوكولاتة على العجينة.",
            "تُطوى العجينة وتُقطع إلى قطع صغيرة.",
            "توضع القطع في صينية للخبز.",
            "تُدهن ببيضة مخفوقة.",
            "تُخبز على درجة حرارة 190 حتى تصبح ذهبية ومقرمشة.",
            "يُرش السكر البودرة قبل التقديم."
        ]
    }
},

{
    id: 48,
    category: "Pastries",
    name: {
        en: "Mini Pizza Pastries",
        ar: "فطائر بيتزا صغيرة"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfJNFml8-9nOeelEe27Q6KWMqRObKLTdjEWQ&s",
    time: "35 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "2 cups"
        },
        {
            name: { en: "Yeast", ar: "خميرة" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Mozzarella", ar: "موتزاريلا" },
            quantity: "1 cup"
        },
        {
            name: { en: "Bell Pepper", ar: "فلفل ألوان" },
            quantity: "1 pepper"
        }
    ],
    steps: {
        en: [
            "Mix 2 cups of flour with 1 tbsp of yeast.",
            "Add warm water gradually and knead the dough.",
            "Let the dough rest for 30 minutes.",
            "Roll out the dough and cut it into small circles.",
            "Spread tomato sauce over each piece.",
            "Add mozzarella and chopped bell pepper.",
            "Bake at 200°C until golden and the cheese melts."
        ],
        ar: [
            "يُخلط كوبان من الدقيق مع ملعقة كبيرة من الخميرة.",
            "يُضاف الماء الدافئ تدريجيًا ويتم عجن العجينة.",
            "تُترك العجينة ترتاح لمدة 30 دقيقة.",
            "تُفرد العجينة وتُقطع إلى دوائر صغيرة.",
            "يُضاف صوص الطماطم فوق كل قطعة.",
            "تُضاف الموتزاريلا والفلفل الألوان المقطع.",
            "تُخبز على درجة حرارة 200 حتى يصبح لونها ذهبيًا وتذوب الجبنة."
        ]
    }
},

{
    id: 49,
    category: "Pastries",
    name: {
        en: "Garlic Bread",
        ar: "خبز بالثوم"
    },
    image:
        "https://static01.nyt.com/images/2018/12/11/dining/as-garlic-bread/as-garlic-bread-jumbo.jpg",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Bread", ar: "خبز" },
            quantity: "1 loaf"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "100 g"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "4 cloves"
        },
        {
            name: { en: "Parsley", ar: "بقدونس" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Parmesan", ar: "بارميزان" },
            quantity: "1/4 cup"
        }
    ],
    steps: {
        en: [
            "Cut 1 loaf of bread into slices without separating them completely.",
            "Mix 100 g of butter with 4 minced garlic cloves.",
            "Add 2 tbsp of chopped parsley.",
            "Spread the garlic butter between the bread slices.",
            "Sprinkle 1/4 cup of parmesan cheese on top.",
            "Wrap the bread in foil.",
            "Bake at 180°C for 15 minutes.",
            "Open the foil and bake for another 5 minutes until golden."
        ],
        ar: [
            "يُقطع رغيف الخبز إلى شرائح دون فصلها تمامًا.",
            "تُخلط 100 جرام من الزبدة مع 4 فصوص من الثوم المفروم.",
            "يُضاف ملعقتان كبيرتان من البقدونس المفروم.",
            "تُدهن زبدة الثوم بين شرائح الخبز.",
            "تُرش ربع كوب من جبنة البارميزان على الوجه.",
            "يُلف الخبز بورق الفويل.",
            "يُخبز على درجة حرارة 180 لمدة 15 دقيقة.",
            "يُفتح الفويل ويُخبز لمدة 5 دقائق إضافية حتى يصبح ذهبيًا."
        ]
    }
},

{
    id: 50,
    category: "Pastries",
    name: {
        en: "Cheese Puffs",
        ar: "فطائر الجبنة"
    },
    image:
        "https://www.simplyrecipes.com/thmb/JHYSGBLX8p8ULNWbfXxsEmVPDWw=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/__opt__aboutcom__coeus__resources__content_migration__simply_recipes__uploads__2010__02__cheddar-cheese-puffs-horiz-1800-a-b40292bfef0e4d1e8cdba95c90c157db.jpg",
    time: "30 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "400 g"
        },
        {
            name: { en: "Mozzarella", ar: "موتزاريلا" },
            quantity: "1 cup"
        },
        {
            name: { en: "Feta Cheese", ar: "جبنة فيتا" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        }
    ],
    steps: {
        en: [
            "Cut 400 g of puff pastry into squares.",
            "Mix 1 cup of mozzarella with 1/2 cup of feta cheese.",
            "Place a spoonful of cheese mixture in the center of each square.",
            "Fold the pastry and seal the edges.",
            "Brush with beaten egg.",
            "Bake at 190°C until golden and crispy.",
            "Serve warm."
        ],
        ar: [
            "تُقطع 400 جرام من عجينة البف باستري إلى مربعات.",
            "تُخلط كوب من الموتزاريلا مع نصف كوب من جبنة الفيتا.",
            "توضع ملعقة من خليط الجبنة في منتصف كل مربع.",
            "تُطوى العجينة وتُغلق الأطراف.",
            "تُدهن بالبيض المخفوق.",
            "تُخبز على درجة حرارة 190 حتى تصبح ذهبية ومقرمشة.",
            "تُقدم دافئة."
        ]
    }
},

{
    id: 51,
    category: "Pastries",
    name: {
        en: "Jam Danish",
        ar: "دانش بالمربى"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHVHKyIhL6l6a1ttXExdcB4blzj7AxQZMIIw&s",
    time: "35 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "400 g"
        },
        {
            name: { en: "Strawberry Jam", ar: "مربى فراولة" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Cream Cheese", ar: "جبنة كريمي" },
            quantity: "100 g"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        }
    ],
    steps: {
        en: [
            "Cut the puff pastry into small squares.",
            "Place 1 tsp of cream cheese in the center of each square.",
            "Add 1 tsp of strawberry jam.",
            "Fold the corners toward the center.",
            "Brush the pastries with beaten egg.",
            "Bake at 190°C until golden.",
            "Let them cool slightly before serving."
        ],
        ar: [
            "تُقطع عجينة البف باستري إلى مربعات صغيرة.",
            "توضع ملعقة صغيرة من الجبنة الكريمي في منتصف كل مربع.",
            "تُضاف ملعقة صغيرة من مربى الفراولة.",
            "تُطوى أطراف العجينة نحو المنتصف.",
            "تُدهن الفطائر بالبيض المخفوق.",
            "تُخبز على درجة حرارة 190 حتى تصبح ذهبية.",
            "تُترك لتبرد قليلًا قبل التقديم."
        ]
    }
},

{
    id: 52,
    category: "Pastries",
    name: {
        en: "Chocolate Danish",
        ar: "دانش بالشوكولاتة"
    },
    image:
        "https://www.crazyforcrust.com/wp-content/uploads/2015/05/Chocolate-Cheese-Danish-12-of-13.jpg",
    time: "40 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Puff Pastry", ar: "عجينة بف باستري" },
            quantity: "400 g"
        },
        {
            name: { en: "Chocolate Spread", ar: "كريمة شوكولاتة" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Almonds", ar: "لوز" },
            quantity: "1/4 cup"
        },
        {
            name: { en: "Egg", ar: "بيض" },
            quantity: "1 egg"
        }
    ],
    steps: {
        en: [
            "Roll out 400 g of puff pastry.",
            "Cut the pastry into rectangles.",
            "Spread 1/2 cup of chocolate spread in the center.",
            "Sprinkle 1/4 cup of chopped almonds.",
            "Fold the pastry around the filling.",
            "Brush with beaten egg.",
            "Bake at 190°C until golden and flaky.",
            "Serve warm."
        ],
        ar: [
            "تُفرد 400 جرام من عجينة البف باستري.",
            "تُقطع العجينة إلى مستطيلات.",
            "تُدهن نصف كوب من كريمة الشوكولاتة في المنتصف.",
            "يُرش ربع كوب من اللوز المفروم.",
            "تُطوى العجينة حول الحشوة.",
            "تُدهن بالبيض المخفوق.",
            "تُخبز على درجة حرارة 190 حتى تصبح ذهبية وهشة.",
            "تُقدم دافئة."
        ]
    }
},


/* =========================================================
   DRINKS
========================================================= */

{
    id: 53,
    category: "Drinks",
    name: {
        en: "Fresh Lemonade",
        ar: "ليمونادة فريش"
    },
    image:
        "https://www.themerchantbaker.com/wp-content/uploads/2015/08/Fresh-Lemonade-Third-REV.jpg",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Lemons", ar: "ليمون" },
            quantity: "4 lemons"
        },
        {
            name: { en: "Water", ar: "ماء" },
            quantity: "4 cups"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Squeeze the juice from 4 lemons.",
            "Mix the lemon juice with 4 cups of cold water.",
            "Add 1/2 cup of sugar and stir until dissolved.",
            "Add 1 cup of ice cubes.",
            "Mix well and serve chilled."
        ],
        ar: [
            "اعصري عصير 4 حبات من الليمون.",
            "اخلطي عصير الليمون مع 4 أكواب من الماء البارد.",
            "أضيفي نصف كوب من السكر وقلبي حتى يذوب.",
            "أضيفي كوبًا من مكعبات الثلج.",
            "اخلطي جيدًا وقدميه باردًا."
        ]
    }
},

{
    id: 54,
    category: "Drinks",
    name: {
        en: "Strawberry Smoothie",
        ar: "سموذي الفراولة"
    },
    image:
       "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ77T5Ixy3-7hNHGb1oTQgEPFVE9uPkSZz3Sw&s",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Strawberries", ar: "فراولة" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Honey", ar: "عسل" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Wash 1.5 cups of strawberries and remove the stems.",
            "Add the strawberries to a blender.",
            "Add 1 cup of milk and 2 tbsp of honey.",
            "Add 1/2 cup of ice cubes.",
            "Blend until smooth and creamy.",
            "Pour into glasses and serve cold."
        ],
        ar: [
            "اغسلي كوبًا ونصف من الفراولة وأزيلي العيدان.",
            "ضعي الفراولة في الخلاط.",
            "أضيفي كوبًا من اللبن وملعقتين كبيرتين من العسل.",
            "أضيفي نصف كوب من مكعبات الثلج.",
            "اخلطي حتى يصبح القوام ناعمًا وكريميًا.",
            "صبي السموذي في أكواب وقدميه باردًا."
        ]
    }
},

{
    id: 55,
    category: "Drinks",
    name: {
        en: "Mango Smoothie",
        ar: "سموذي المانجو"
    },
    image:
        "https://www.purelykaylie.com/wp-content/uploads/2021/07/mango-banana-smoothie-3.jpg",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Mango", ar: "مانجو" },
            quantity: "2 mangoes"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Honey", ar: "عسل" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Peel and cut 2 mangoes into small pieces.",
            "Place the mango pieces in a blender.",
            "Add 1 cup of milk and 1 tbsp of honey.",
            "Add 1/2 cup of ice cubes.",
            "Blend until smooth.",
            "Serve chilled."
        ],
        ar: [
            "قشري حبتين من المانجو وقطعيهما إلى قطع صغيرة.",
            "ضعي قطع المانجو في الخلاط.",
            "أضيفي كوبًا من اللبن وملعقة كبيرة من العسل.",
            "أضيفي نصف كوب من مكعبات الثلج.",
            "اخلطي حتى يصبح الخليط ناعمًا.",
            "قدميه باردًا."
        ]
    }
},

{
    id: 56,
    category: "Drinks",
    name: {
        en: "Iced Coffee",
        ar: "قهوة مثلجة"
    },
    image:
        "https://frostingandfettuccine.com/wp-content/uploads/2022/12/Caramel-Iced-Coffee-6.jpg",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Instant Coffee", ar: "قهوة سريعة التحضير" },
            quantity: "2 tsp"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "2 tsp"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Dissolve 2 tsp of instant coffee in a small amount of warm water.",
            "Add 2 tsp of sugar and mix well.",
            "Fill a glass with 1 cup of ice cubes.",
            "Pour 1 cup of cold milk over the ice.",
            "Add the coffee mixture.",
            "Stir well and serve immediately."
        ],
        ar: [
            "ذوبي ملعقتين صغيرتين من القهوة سريعة التحضير في كمية صغيرة من الماء الدافئ.",
            "أضيفي ملعقتين صغيرتين من السكر وقلبي جيدًا.",
            "املئي كوبًا بكوب من مكعبات الثلج.",
            "صبي كوبًا من اللبن البارد فوق الثلج.",
            "أضيفي خليط القهوة.",
            "قلبي جيدًا وقدميها فورًا."
        ]
    }
},

{
    id: 57,
    category: "Drinks",
    name: {
        en: "Hot Chocolate",
        ar: "هوت شوكليت"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnurlPAU_aWo5JU6M5OrP1aPhOjiPZkopKEw&s",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "2 cups"
        },
        {
            name: { en: "Cocoa Powder", ar: "كاكاو بودرة" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Dark Chocolate", ar: "شوكولاتة دارك" },
            quantity: "50 g"
        }
    ],
    steps: {
        en: [
            "Heat 2 cups of milk in a saucepan.",
            "Add 2 tbsp of cocoa powder and 2 tbsp of sugar.",
            "Stir well until the cocoa dissolves.",
            "Add 50 g of dark chocolate.",
            "Stir until the chocolate melts completely.",
            "Pour into cups and serve hot."
        ],
        ar: [
            "سخني كوبين من اللبن في وعاء.",
            "أضيفي ملعقتين كبيرتين من الكاكاو وملعقتين كبيرتين من السكر.",
            "قلبي جيدًا حتى يذوب الكاكاو.",
            "أضيفي 50 جرامًا من الشوكولاتة الدارك.",
            "قلبي حتى تذوب الشوكولاتة تمامًا.",
            "صبي المشروب في أكواب وقدميه ساخنًا."
        ]
    }
},

{
    id: 58,
    category: "Drinks",
    name: {
        en: "Banana Milkshake",
        ar: "ميلك شيك بالموز"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-MXXBnTvd-T5wcW1avw0rOmLYBzOQB3N4Iw&s",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Bananas", ar: "موز" },
            quantity: "2 bananas"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Vanilla Ice Cream", ar: "آيس كريم فانيليا" },
            quantity: "2 scoops"
        },
        {
            name: { en: "Honey", ar: "عسل" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Peel and slice 2 bananas.",
            "Add the bananas to a blender.",
            "Add 1.5 cups of milk and 2 scoops of vanilla ice cream.",
            "Add 1 tbsp of honey.",
            "Blend until smooth and creamy.",
            "Pour into glasses and serve cold."
        ],
        ar: [
            "قشري حبتين من الموز وقطعيهما.",
            "ضعي الموز في الخلاط.",
            "أضيفي كوبًا ونصف من اللبن و2 سكوب من آيس كريم الفانيليا.",
            "أضيفي ملعقة كبيرة من العسل.",
            "اخلطي حتى يصبح القوام ناعمًا وكريميًا.",
            "صبي الميلك شيك في الأكواب وقدميه باردًا."
        ]
    }
},

{
    id: 59,
    category: "Drinks",
    name: {
        en: "Fresh Orange Juice",
        ar: "عصير برتقال فريش"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUQmey4AWHxuusqFrVXrf9NKhfLONcGWlOMQ&s",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Oranges", ar: "برتقال" },
            quantity: "5 oranges"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1/2 cup"
        }
    ],
    steps: {
        en: [
            "Wash and cut 5 oranges in half.",
            "Squeeze the oranges to extract the juice.",
            "Add 1 tbsp of sugar if needed.",
            "Strain the juice if desired.",
            "Add 1/2 cup of ice cubes.",
            "Serve immediately."
        ],
        ar: [
            "اغسلي 5 حبات من البرتقال واقطعيها إلى نصفين.",
            "اعصري البرتقال للحصول على العصير.",
            "أضيفي ملعقة كبيرة من السكر حسب الرغبة.",
            "صفي العصير إذا رغبتِ.",
            "أضيفي نصف كوب من مكعبات الثلج.",
            "قدميه فورًا."
        ]
    }
},

{
    id: 60,
    category: "Drinks",
    name: {
        en: "Iced Matcha Latte",
        ar: "ماتشا لاتيه مثلج"
    },
    image:
        "https://myeverydaytable.com/wp-content/uploads/IcedMatcha-7.jpg",
    time: "10 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Matcha Powder", ar: "ماتشا بودرة" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Hot Water", ar: "ماء ساخن" },
            quantity: "1/4 cup"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Honey", ar: "عسل" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Mix 1 tsp of matcha powder with 1/4 cup of hot water.",
            "Whisk until the matcha becomes smooth.",
            "Add 1 tbsp of honey and mix well.",
            "Fill a glass with 1 cup of ice cubes.",
            "Pour 1 cup of cold milk over the ice.",
            "Add the matcha mixture.",
            "Stir well and serve cold."
        ],
        ar: [
            "اخلطي ملعقة صغيرة من الماتشا مع ربع كوب من الماء الساخن.",
            "اخفقي جيدًا حتى تصبح الماتشا ناعمة.",
            "أضيفي ملعقة كبيرة من العسل وقلبي جيدًا.",
            "املئي كوبًا بكوب من مكعبات الثلج.",
            "صبي كوبًا من اللبن البارد فوق الثلج.",
            "أضيفي خليط الماتشا.",
            "قلبي جيدًا وقدميه باردًا."
        ]
    }
},

{
    id: 61,
    category: "Drinks",
    name: {
        en: "Peach Iced Tea",
        ar: "آيس تي بالخوخ"
    },
    image:
        "https://images.immediate.co.uk/production/volatile/sites/2/2023/03/Peach-iced-tea-197aa60.jpg",
    time: "15 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Black Tea", ar: "شاي أسود" },
            quantity: "2 tea bags"
        },
        {
            name: { en: "Peach", ar: "خوخ" },
            quantity: "2 peaches"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "3 tbsp"
        },
        {
            name: { en: "Water", ar: "ماء" },
            quantity: "3 cups"
        },
        {
            name: { en: "Ice Cubes", ar: "مكعبات ثلج" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Boil 3 cups of water.",
            "Add 2 black tea bags and steep for 5 minutes.",
            "Remove the tea bags and add 3 tbsp of sugar.",
            "Blend 2 peaches until smooth.",
            "Mix the peach puree with the tea.",
            "Add 1 cup of ice cubes.",
            "Serve chilled."
        ],
        ar: [
            "اغلي 3 أكواب من الماء.",
            "أضيفي كيسين من الشاي الأسود واتركيهما لمدة 5 دقائق.",
            "أزيلي أكياس الشاي وأضيفي 3 ملاعق كبيرة من السكر.",
            "اخلطي حبتين من الخوخ حتى يصبح القوام ناعمًا.",
            "اخلطي الخوخ المهروس مع الشاي.",
            "أضيفي كوبًا من مكعبات الثلج.",
            "قدميه باردًا."
        ]
    }
},

{
    id: 62,
    category: "Drinks",
    name: {
        en: "Caramel Latte",
        ar: "لاتيه بالكراميل"
    },
    image:
        "https://www.chilitochoc.com/wp-content/uploads/2022/12/homemade-caramel-latte-ft.jpg",
    time: "15 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Espresso", ar: "إسبريسو" },
            quantity: "2 shots"
        },
        {
            name: { en: "Milk", ar: "لبن" },
            quantity: "1 cup"
        },
        {
            name: { en: "Caramel Sauce", ar: "صوص كراميل" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Sugar", ar: "سكر" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Prepare 2 shots of espresso.",
            "Heat 1 cup of milk until warm and frothy.",
            "Add 2 tbsp of caramel sauce to the cup.",
            "Pour the espresso over the caramel.",
            "Add the warm milk and stir well.",
            "Add 1 tsp of sugar if desired.",
            "Serve warm."
        ],
        ar: [
            "حضري 2 شوت من الإسبريسو.",
            "سخني كوبًا من اللبن حتى يصبح دافئًا ورغويًا.",
            "أضيفي ملعقتين كبيرتين من صوص الكراميل إلى الكوب.",
            "صبي الإسبريسو فوق الكراميل.",
            "أضيفي اللبن الدافئ وقلبي جيدًا.",
            "أضيفي ملعقة صغيرة من السكر حسب الرغبة.",
            "قدميه دافئًا."
        ]
    }
},

/* =========================================================
   POPULAR EGYPTIAN FOOD
========================================================= */

{
    id: 63,
    category: "Popular Egyptian Food",
    name: {
        en: "Koshari",
        ar: "كشري"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmokB-oPhpbH5basWgJR4pDz-El4j5Qgnv-Q&s",
    time: "60 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Rice", ar: "أرز" },
            quantity: "1 cup"
        },
        {
            name: { en: "Lentils", ar: "عدس" },
            quantity: "1 cup"
        },
        {
            name: { en: "Macaroni", ar: "مكرونة" },
            quantity: "1 cup"
        },
        {
            name: { en: "Chickpeas", ar: "حمص" },
            quantity: "1 cup"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "2 cups"
        },
        {
            name: { en: "Fried Onions", ar: "بصل مقلي" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Cook 1 cup of rice until tender.",
            "Boil 1 cup of lentils until cooked.",
            "Cook 1 cup of macaroni and drain well.",
            "Prepare 2 cups of tomato sauce with garlic and spices.",
            "Mix the rice, lentils, and macaroni.",
            "Add 1 cup of cooked chickpeas.",
            "Top with tomato sauce and fried onions.",
            "Serve hot."
        ],
        ar: [
            "يُطهى كوب من الأرز حتى ينضج.",
            "يُسلق كوب من العدس حتى ينضج.",
            "تُسلق كوب من المكرونة وتُصفى جيدًا.",
            "يُحضر كوبان من صوص الطماطم مع الثوم والتوابل.",
            "يُخلط الأرز والعدس والمكرونة.",
            "يُضاف كوب من الحمص المسلوق.",
            "يُضاف صوص الطماطم والبصل المقلي على الوجه.",
            "يُقدم ساخنًا."
        ]
    }
},

{
    id: 64,
    category: "Popular Egyptian Food",
    name: {
        en: "Egyptian Sayadeya",
        ar: "صيادية السمك"
    },
    image:
        "https://www.fufuskitchen.com/wp-content/uploads/2020/09/sayadieh-1-scaled.webp",
    time: "60 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Fish Fillets", ar: "فيليه سمك" },
            quantity: "500 g"
        },
        {
            name: { en: "Rice", ar: "أرز" },
            quantity: "2 cups"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "2 onions"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "3 cloves"
        },
        {
            name: { en: "Cumin", ar: "كمون" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Black Pepper", ar: "فلفل أسود" },
            quantity: "1/2 tsp"
        }
    ],
    steps: {
        en: [
            "Season 500 g of fish fillets with salt, cumin, and black pepper.",
            "Fry the fish until golden and set it aside.",
            "Slice 2 onions and cook them until deeply golden.",
            "Add 3 minced garlic cloves and stir for one minute.",
            "Add 2 cups of washed rice and mix well.",
            "Add enough hot water and season with salt and pepper.",
            "Cover and cook over low heat until the rice is tender.",
            "Serve the rice with the fried fish on top."
        ],
        ar: [
            "تبلي 500 جرام من فيليه السمك بالملح والكمون والفلفل الأسود.",
            "اقلي السمك حتى يصبح لونه ذهبيًا واتركيه جانبًا.",
            "قطعي بصلتين واطهيهما حتى يصبح لونهما بنيًا ذهبيًا.",
            "أضيفي 3 فصوص من الثوم المفروم وقلبي لمدة دقيقة.",
            "أضيفي كوبين من الأرز المغسول وقلبي جيدًا.",
            "أضيفي كمية مناسبة من الماء الساخن وتبلي بالملح والفلفل.",
            "غطي الوعاء واطهي الأرز على نار هادئة حتى ينضج.",
            "قدمي الأرز مع السمك المقلي على الوجه."
        ]
    }
},

{
    id: 65,
    category: "Popular Egyptian Food",
    name: {
        en: "Molokhia",
        ar: "ملوخية"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpNytNPfUW97-70CUeOtr4MOrh_AFW8hxS4A&s",
    time: "40 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Molokhia", ar: "ملوخية" },
            quantity: "500 g"
        },
        {
            name: { en: "Chicken Stock", ar: "شوربة فراخ" },
            quantity: "4 cups"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "6 cloves"
        },
        {
            name: { en: "Coriander", ar: "كزبرة ناشفة" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Heat 4 cups of chicken stock in a pot.",
            "Add 500 g of chopped molokhia.",
            "Stir gently and cook over low heat.",
            "Do not let the molokhia boil strongly.",
            "Crush 6 cloves of garlic.",
            "Fry the garlic with 2 tbsp of butter and 1 tbsp of coriander.",
            "Add the garlic mixture to the molokhia.",
            "Serve hot with rice."
        ],
        ar: [
            "سخني 4 أكواب من شوربة الفراخ في وعاء.",
            "أضيفي 500 جرام من الملوخية المفرومة.",
            "قلبي بهدوء واتركيها على نار هادئة.",
            "تجنبي غلي الملوخية بقوة.",
            "افرمي 6 فصوص من الثوم.",
            "حمري الثوم مع ملعقتين كبيرتين من الزبدة وملعقة كبيرة من الكزبرة.",
            "أضيفي خليط الثوم إلى الملوخية.",
            "قدميها ساخنة مع الأرز."
        ]
    }
},

{
    id: 66,
    category: "Popular Egyptian Food",
    name: {
        en: "Mahshi",
        ar: "محشي"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeeWujsUeMRqBgDgWln0qiPleTt8rZiW2ibw&s",
    time: "90 min",
    difficulty: {
        en: "Hard",
        ar: "صعب"
    },
    ingredients: [
        {
            name: { en: "Zucchini", ar: "كوسة" },
            quantity: "6 zucchini"
        },
        {
            name: { en: "Rice", ar: "أرز" },
            quantity: "1.5 cups"
        },
        {
            name: { en: "Tomato", ar: "طماطم" },
            quantity: "3 tomatoes"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Parsley", ar: "بقدونس" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "1 cup"
        }
    ],
    steps: {
        en: [
            "Wash and hollow out 6 zucchini.",
            "Wash 1.5 cups of rice.",
            "Mix the rice with chopped tomatoes, onion, and parsley.",
            "Add 1 cup of tomato sauce and season with spices.",
            "Stuff the zucchini with the rice mixture.",
            "Arrange the stuffed zucchini in a pot.",
            "Add warm water and tomato sauce.",
            "Cook over medium heat until the rice and zucchini are tender."
        ],
        ar: [
            "اغسلي 6 حبات من الكوسة وأفرغيها من الداخل.",
            "اغسلي كوبًا ونصف من الأرز.",
            "اخلطي الأرز مع الطماطم والبصل والبقدونس المفروم.",
            "أضيفي كوبًا من صوص الطماطم والتوابل.",
            "احشي الكوسة بخليط الأرز.",
            "رصي الكوسة المحشية في وعاء.",
            "أضيفي الماء الدافئ وصوص الطماطم.",
            "اطهيها على نار متوسطة حتى ينضج الأرز والكوسة."
        ]
    }
},

{
    id: 67,
    category: "Popular Egyptian Food",
    name: {
        en: "Fatta",
        ar: "فتة"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0gzF6i4w364ke7tQwTLToVK4fGUndy9NSNA&s",
    time: "45 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Rice", ar: "أرز" },
            quantity: "2 cups"
        },
        {
            name: { en: "Pita Bread", ar: "عيش بلدي" },
            quantity: "2 loaves"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "4 cloves"
        },
        {
            name: { en: "Vinegar", ar: "خل" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Tomato Sauce", ar: "صوص طماطم" },
            quantity: "1 cup"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "2 tbsp"
        }
    ],
    steps: {
        en: [
            "Cook 2 cups of rice until tender.",
            "Cut 2 loaves of pita bread into pieces.",
            "Toast the bread until crispy.",
            "Mix 4 cloves of garlic with 2 tbsp of vinegar.",
            "Prepare 1 cup of tomato sauce.",
            "Layer the toasted bread and rice in a serving dish.",
            "Pour the garlic and vinegar mixture over the layers.",
            "Top with tomato sauce and melted butter."
        ],
        ar: [
            "اطهي كوبين من الأرز حتى ينضج.",
            "قطعي رغيفين من العيش البلدي إلى قطع.",
            "حمصي العيش حتى يصبح مقرمشًا.",
            "اخلطي 4 فصوص من الثوم مع ملعقتين كبيرتين من الخل.",
            "حضري كوبًا من صوص الطماطم.",
            "رصي العيش المحمص والأرز في طبق التقديم.",
            "صبي خليط الثوم والخل فوق الطبقات.",
            "أضيفي صوص الطماطم والزبدة المذابة على الوجه."
        ]
    }
},

{
    id: 68,
    category: "Popular Egyptian Food",
    name: {
        en: "Kebda Eskandarani",
        ar: "كبدة إسكندراني"
    },
    image:
        "https://elwasfa.com/wp-content/uploads/2024/02/for-web-.jpg",
    time: "25 min",
    difficulty: {
        en: "Easy",
        ar: "سهل"
    },
    ingredients: [
        {
            name: { en: "Beef Liver", ar: "كبدة بقري" },
            quantity: "500 g"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "5 cloves"
        },
        {
            name: { en: "Green Pepper", ar: "فلفل أخضر" },
            quantity: "2 peppers"
        },
        {
            name: { en: "Lemon Juice", ar: "عصير ليمون" },
            quantity: "2 tbsp"
        },
        {
            name: { en: "Vinegar", ar: "خل" },
            quantity: "1 tbsp"
        }
    ],
    steps: {
        en: [
            "Cut 500 g of beef liver into thin slices.",
            "Chop 5 cloves of garlic and 2 green peppers.",
            "Heat a little oil in a pan.",
            "Add the garlic and peppers.",
            "Add the liver and cook over high heat.",
            "Add 2 tbsp of lemon juice and 1 tbsp of vinegar.",
            "Season with salt, cumin, and black pepper.",
            "Cook until the liver is tender and serve hot with bread."
        ],
        ar: [
            "قطعي 500 جرام من الكبدة إلى شرائح رفيعة.",
            "افرمي 5 فصوص من الثوم وفلفلين أخضر.",
            "سخني قليلًا من الزيت في مقلاة.",
            "أضيفي الثوم والفلفل.",
            "أضيفي الكبدة واطهيها على نار عالية.",
            "أضيفي ملعقتين كبيرتين من عصير الليمون وملعقة كبيرة من الخل.",
            "تبلي بالملح والكمون والفلفل الأسود.",
            "اطهيها حتى تنضج وقدميها ساخنة مع العيش."
        ]
    }
},

{
    id: 69,
    category: "Popular Egyptian Food",
    name: {
        en: "Feteer Meshaltet",
        ar: "فطير مشلتت"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwTlpksA8XJo2uIgeAe1XIOMJHjFiC28qvuA&s",
    time: "90 min",
    difficulty: {
        en: "Hard",
        ar: "صعب"
    },
    ingredients: [
        {
            name: { en: "Flour", ar: "دقيق" },
            quantity: "4 cups"
        },
        {
            name: { en: "Water", ar: "ماء" },
            quantity: "2 cups"
        },
        {
            name: { en: "Butter", ar: "زبدة" },
            quantity: "200 g"
        },
        {
            name: { en: "Oil", ar: "زيت" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Salt", ar: "ملح" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Mix 4 cups of flour with 1 tsp of salt.",
            "Add 2 cups of water gradually and knead the dough.",
            "Let the dough rest for 30 minutes.",
            "Stretch the dough very thin.",
            "Spread butter and oil over the dough.",
            "Fold the dough several times.",
            "Place it in a baking tray and flatten gently.",
            "Bake at 220°C until golden and flaky."
        ],
        ar: [
            "اخلطي 4 أكواب من الدقيق مع ملعقة صغيرة من الملح.",
            "أضيفي كوبين من الماء تدريجيًا واعجني العجينة.",
            "اتركي العجينة ترتاح لمدة 30 دقيقة.",
            "افردي العجينة بشكل رفيع جدًا.",
            "ادهني العجينة بالزبدة والزيت.",
            "اطوي العجينة عدة مرات.",
            "ضعيها في صينية واضغطي عليها برفق.",
            "اخبزيها على درجة حرارة 220 حتى تصبح ذهبية ومورقة."
        ]
    }
},

{
    id: 70,
    category: "Popular Egyptian Food",
    name: {
        en: "Hawawshi",
        ar: "حواوشي"
    },
    image:
        "https://thecozyvegankitchen.com/wp-content/uploads/2025/04/IMG_8728_jpg-2.jpg",
    time: "45 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Minced Beef", ar: "لحمة مفرومة" },
            quantity: "500 g"
        },
        {
            name: { en: "Pita Bread", ar: "عيش بلدي" },
            quantity: "4 loaves"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "2 onions"
        },
        {
            name: { en: "Green Pepper", ar: "فلفل أخضر" },
            quantity: "2 peppers"
        },
        {
            name: { en: "Tomato", ar: "طماطم" },
            quantity: "1 tomato"
        }
    ],
    steps: {
        en: [
            "Finely chop 2 onions, 2 green peppers, and 1 tomato.",
            "Mix the vegetables with 500 g of minced beef.",
            "Season with salt, black pepper, and spices.",
            "Cut the pita bread open from one side.",
            "Fill each loaf with the meat mixture.",
            "Brush the bread with a little oil.",
            "Bake at 200°C until the meat is cooked and the bread is crispy.",
            "Serve hot."
        ],
        ar: [
            "افرمي بصلتين وفلفلين أخضر وحبة طماطم جيدًا.",
            "اخلطي الخضروات مع 500 جرام من اللحمة المفرومة.",
            "تبلي بالملح والفلفل الأسود والتوابل.",
            "افتحي العيش البلدي من أحد الجوانب.",
            "احشي كل رغيف بخليط اللحمة.",
            "ادهني العيش بقليل من الزيت.",
            "اخبزيه على درجة حرارة 200 حتى تنضج اللحمة ويصبح العيش مقرمشًا.",
            "قدميه ساخنًا."
        ]
    }
},

{
    id: 71,
    category: "Popular Egyptian Food",
    name: {
        en: "Egyptian Kofta",
        ar: "كفتة مصرية"
    },
    image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTVIQfPnjjqgZpEP4ukckwZ8D2TRp0xW1yEQ&s",
    time: "40 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Ground Beef", ar: "لحمة مفرومة" },
            quantity: "500 g"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Parsley", ar: "بقدونس" },
            quantity: "1/2 cup"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "2 cloves"
        },
        {
            name: { en: "Cumin", ar: "كمون" },
            quantity: "1 tsp"
        },
        {
            name: { en: "Black Pepper", ar: "فلفل أسود" },
            quantity: "1/2 tsp"
        }
    ],
    steps: {
        en: [
            "Finely chop 1 onion, 1/2 cup of parsley, and 2 garlic cloves.",
            "Mix the vegetables with 500 g of ground beef.",
            "Add 1 tsp of cumin, 1/2 tsp of black pepper, and salt.",
            "Mix the ingredients well until combined.",
            "Shape the mixture into small kofta pieces.",
            "Place the kofta on a baking tray.",
            "Bake at 200°C until cooked and golden.",
            "Serve hot with rice, bread, or salad."
        ],
        ar: [
            "افرمي بصلة ونصف كوب من البقدونس وفصين من الثوم جيدًا.",
            "اخلطي الخضروات مع 500 جرام من اللحمة المفرومة.",
            "أضيفي ملعقة صغيرة من الكمون ونصف ملعقة صغيرة من الفلفل الأسود والملح.",
            "اخلطي المكونات جيدًا حتى تتجانس.",
            "شكلي الخليط إلى قطع كفتة صغيرة.",
            "ضعي الكفتة في صينية.",
            "اخبزيها على درجة حرارة 200 حتى تنضج ويصبح لونها ذهبيًا.",
            "قدميها ساخنة مع الأرز أو العيش أو السلطة."
        ]
    }
},


{
    id: 72,
    category: "Popular Egyptian Food",
    name: {
        en: "Egyptian Grilled Chicken",
        ar: "فراخ مشوية مصرية"
    },
    image:
        "https://www.themediterraneandish.com/wp-content/uploads/2021/06/grilled-chicken-wings-recipe-7.jpg",
    time: "60 min",
    difficulty: {
        en: "Medium",
        ar: "متوسط"
    },
    ingredients: [
        {
            name: { en: "Chicken", ar: "فراخ" },
            quantity: "1 whole chicken"
        },
        {
            name: { en: "Onion", ar: "بصل" },
            quantity: "1 onion"
        },
        {
            name: { en: "Garlic", ar: "ثوم" },
            quantity: "4 cloves"
        },
        {
            name: { en: "Lemon Juice", ar: "عصير ليمون" },
            quantity: "3 tbsp"
        },
        {
            name: { en: "Paprika", ar: "بابريكا" },
            quantity: "1 tbsp"
        },
        {
            name: { en: "Cumin", ar: "كمون" },
            quantity: "1 tsp"
        }
    ],
    steps: {
        en: [
            "Clean the chicken and cut it into pieces.",
            "Blend 1 onion with 4 garlic cloves.",
            "Add 3 tbsp of lemon juice, 1 tbsp of paprika, and 1 tsp of cumin.",
            "Mix the marinade well with the chicken.",
            "Let the chicken marinate for at least 30 minutes.",
            "Place the chicken on a baking tray.",
            "Bake at 200°C until fully cooked and golden.",
            "Serve hot with rice, bread, or salad."
        ],
        ar: [
            "نظفي الفراخ وقطعيها إلى قطع.",
            "افرمي بصلة مع 4 فصوص من الثوم.",
            "أضيفي 3 ملاعق كبيرة من عصير الليمون وملعقة كبيرة من البابريكا وملعقة صغيرة من الكمون.",
            "اخلطي التتبيلة جيدًا مع الفراخ.",
            "اتركي الفراخ في التتبيلة لمدة 30 دقيقة على الأقل.",
            "ضعي الفراخ في صينية.",
            "اخبزيها على درجة حرارة 200 حتى تنضج تمامًا ويصبح لونها ذهبيًا.",
            "قدميها ساخنة مع الأرز أو العيش أو السلطة."
        ]
    }
},

  
];