const menuArray = [
    {
        name: "Zalabia",
        arabicName: "زلابية",
        ingredients: ["Fried Dough Balls"],
        category: "Eastern Sweets",
        categoryArabic: "حلويات شرقية",
        price: 35,
        emoji: "🧁",
        id: 0
    },
    {
        name: "Balah El Sham",
        arabicName: "بلح الشام",
        ingredients: ["Sweet Fritters"],
        category: "Eastern Sweets",
        categoryArabic: "حلويات شرقية",
        price: 45,
        emoji: "🧁",
        id: 1
    },
    {
        name: "Meshabek",
        arabicName: "مشبك",
        ingredients: ["Honey Syrup Lattice"],
        category: "Eastern Sweets",
        categoryArabic: "حلويات شرقية",
        price: 30,
        emoji: "🧁",
        id: 2
    },
    {
        name: "Kunafa with Nuts",
        arabicName: "كنافة مكسرات",
        ingredients: [],
        category: "Eastern Sweets",
        categoryArabic: "حلويات شرقية",
        price: 30,
        emoji: "🧁",
        id: 3
    },
    {
        name: "Kunafa with Cream",
        arabicName: "كنافة قشطة",
        ingredients: [],
        category: "Eastern Sweets",
        categoryArabic: "حلويات شرقية",
        price: 30,
        emoji: "🧁",
        id: 4
    },
    {
        name: "Kunafa w pistachio cream chocolate",
        arabicName: "كنافة بيستاشيو وقشطة وشيكولاتة",
        ingredients: [],
        category: "Eastern Sweets",
        categoryArabic: "حلويات شرقية",
        price: 35,
        emoji: "🧁",
        id: 5
    },
    {
        name: "Goulash with Nuts",
        arabicName: "جلاش مكسرات",
        ingredients: [],
        category: "Goulash (Filo Pastries)",
        categoryArabic: "جلاش",
        price: 28,
        emoji: "🥮",
        id: 6
    },
    {
        name: "Goulash with Cream",
        arabicName: "جلاش قشطة",
        ingredients: [],
        category: "Goulash (Filo Pastries)",
        categoryArabic: "جلاش",
        price: 30,
        emoji: "🥮",
        id: 7
    },
    {
        name: "Goulash Fingers",
        arabicName: "جلاش صوابع",
        ingredients: [],
        category: "Goulash (Filo Pastries)",
        categoryArabic: "جلاش",
        price: 28,
        emoji: "🥮",
        id: 8
    },
    {
        name: "Goulash Rosettes",
        arabicName: "جلاش وردات",
        ingredients: [],
        category: "Goulash (Filo Pastries)",
        categoryArabic: "جلاش",
        price: 28,
        emoji: "🥮",
        id: 9
    },
    {
        name: "Plain Basbousa",
        arabicName: "بسبوسة سادة",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 25,
        emoji: "🍰",
        id: 10
    },
    {
        name: "Basbousa with Nuts",
        arabicName: "بسبوسة مكسرات",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 35,
        emoji: "🍰",
        id: 11
    },
    {
        name: "Plain Ka'ak",
        arabicName: "كعك سادة",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 45,
        emoji: "🍰",
        id: 12
    },
    {
        name: "Ka'ak with Nuts and Walnuts",
        arabicName: "كعك مكسرات وعين جمل",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 50,
        emoji: "🍰",
        id: 13
    },
    {
        name: "Ka'ak with Dates",
        arabicName: "كعك عجوة",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 48,
        emoji: "🍰",
        id: 14
    },
    {
        name: "Ka'ak with Turkish Delight",
        arabicName: "كعك ملبن",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 48,
        emoji: "🍰",
        id: 15
    },
    {
        name: "Ka'ak with Walnuts",
        arabicName: "كعك عين جمل",
        ingredients: [],
        category: "Basbousa & Ka'ak",
        categoryArabic: "بسبوسة وكعك",
        price: 48,
        emoji: "🍰",
        id: 16
    },
    {
        name: "Plain Qarakeesh",
        arabicName: "قراقيش سادة",
        ingredients: [],
        category: "Traditional Baked Goods",
        categoryArabic: "مخبوزات",
        price: 40,
        emoji: "🍞",
        id: 17
    },
    {
        name: "Qarakeesh with Dates",
        arabicName: "قراقيش بعجوة",
        ingredients: [],
        category: "Traditional Baked Goods",
        categoryArabic: "مخبوزات",
        price: 45,
        emoji: "🍞",
        id: 18
    },
    {
        name: "Brioche plain or filled",
        arabicName: "بريوش (سادة/محشو)",
        ingredients: [],
        category: "Traditional Baked Goods",
        categoryArabic: "مخبوزات",
        price: 40,
        emoji: "🍞",
        id: 19
    },
    {
        name: "Hegazyah with or without syrup",
        arabicName: "الحجازية",
        ingredients: [],
        category: "Traditional Baked Goods",
        categoryArabic: "مخبوزات",
        price: 45,
        emoji: "🍞",
        id: 20
    },
    {
        name: "Kaab El Ghazal with Date Crescent",
        arabicName: "كعب الغزال",
        ingredients: [],
        category: "Traditional Baked Goods",
        categoryArabic: "مخبوزات",
        price: 45,
        emoji: "🍞",
        id: 21
    },
    {
        name: "Cheese Borek",
        arabicName: "بوريك بالجبنة",
        ingredients: [],
        category: "Traditional Baked Goods",
        categoryArabic: "مخبوزات",
        price: 35,
        emoji: "🍞",
        id: 22
    },
    {
        name: "Butter Cookies",
        arabicName: "بسكوت زبدة",
        ingredients: [],
        category: "Biscuits & Western Sweets",
        categoryArabic: "بسكوت وحلويات غربية",
        price: 40,
        emoji: "🍪",
        id: 23
    },
    {
        name: "Petit Four (jam nuts and chocolate)",
        arabicName: "بيتيفور مشكل (مربى ومكسرات و شوكولاته)",
        ingredients: [],
        category: "Biscuits & Western Sweets",
        categoryArabic: "بسكوت وحلويات غربية",
        price: 50,
        emoji: "🍪",
        id: 24
    },
    {
        name: "Petit Four Choco and Pistachio",
        arabicName: "بيتيفور مشكل (شيكولاتة بيضا وبني وبيستاشيو)",
        ingredients: [],
        category: "Biscuits & Western Sweets",
        categoryArabic: "بسكوت وحلويات غربية",
        price: 55,
        emoji: "🍪",
        id: 25
    },
    {
        name: "Ghraybeh (Shortbread)",
        arabicName: "غريبة",
        ingredients: [],
        category: "Biscuits & Western Sweets",
        categoryArabic: "بسكوت وحلويات غربية",
        price: 45,
        emoji: "🍪",
        id: 26
    },
    {
        name: "Remosh El Set (Lady's Lashes Cookies)",
        arabicName: "رموش الست",
        ingredients: [],
        category: "Biscuits & Western Sweets",
        categoryArabic: "بسكوت وحلويات غربية",
        price: 45,
        emoji: "🍪",
        id: 27
    },
    {
        name: "Lancashire",
        arabicName: "لانكشاير",
        ingredients: [],
        category: "Biscuits & Western Sweets",
        categoryArabic: "بسكوت وحلويات غربية",
        price: 45,
        emoji: "🍪",
        id: 28
    },
    {
        name: "Mixed Pastries (Cheese and Meat)",
        arabicName: "معجنات مشكله (جبن ولحم)",
        ingredients: [],
        category: "Savory Pastries",
        categoryArabic: "معجنات",
        price: 40,
        emoji: "🥟",
        id: 29
    },
    {
        name: "Feteer (Cheese or Sausage Med)",
        arabicName: "فطير جبن/سوسيس وسط",
        ingredients: [],
        category: "Savory Pastries",
        categoryArabic: "معجنات",
        price: 18,
        emoji: "🥟",
        id: 30
    },
    {
        name: "Feteer with Cream",
        arabicName: "",
        ingredients: [],
        category: "Savory Pastries",
        categoryArabic: "معجنات",
        price: 15,
        emoji: "🥟",
        id: 31
    }
]

export { menuArray }
