"use strict";
if (confirm("Почати тестування?")) {
    //  Задача 1. Описати масив об’єктів – сайтів розроблених компанією з такими властивостями
    // ----- Властивості ------
    // назва компанії на час розробки (назву періодично змінюють)
    // власник компанії
    // споснсори (масив спонсорів)
    //       прізвище спонсора
    //       ім’я  спонсора
    //       сума вкладень спонсора
    // рік випуску
    // вартість сайту
    // Знайти:
    // 1) загальну вартість усіх сайтів
    // 2) кількість сайтів, що було зроблено між 2000 та 2009 рр.
    // 3) кількість сайтів, де сума спонсорських вкладень була більшою за 100000
    // 4) створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
    // 5) знайти рік, коли прибуток був найбільшим
    // 6) упорядкувати список за спаданням прибутку
    // 7) Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000
    console.log("Задача 1. Описати масив об’єктів – сайтів розроблених компанією з такими властивостями");
    const sites = [
        {
            companyName: "WebStudio",
            owner: "John Peterson",
            sponsors: [
                {
                    surname: "Smith",
                    name: "Alexander",
                    investment: 50000,
                },
                {
                    surname: "Brown",
                    name: "Mary",
                    investment: 130000,
                },
            ],
            releaseYear: 2020,
            sitePrice: 1500000,
        },
        {
            companyName: "IT Solutions",
            owner: "Andrew Miller",
            sponsors: [
                {
                    surname: "Wilson",
                    name: "James",
                    investment: 70000,
                },
                {
                    surname: "Taylor",
                    name: "Natalie",
                    investment: 140000,
                },
            ],
            releaseYear: 2021,
            sitePrice: 200000,
        },
        {
            companyName: "Digital World",
            owner: "Michael Johnson",
            sponsors: [
                {
                    surname: "Davis",
                    name: "Robert",
                    investment: 60000,
                },
                {
                    surname: "Clark",
                    name: "Emma",
                    investment: 45000,
                },
            ],
            releaseYear: 2022,
            sitePrice: 180000,
        },
        {
            companyName: "Creative Design",
            owner: "David Wilson",
            sponsors: [
                {
                    surname: "Lewis",
                    name: "Daniel",
                    investment: 8000,
                },
                {
                    surname: "Walker",
                    name: "Olivia",
                    investment: 15500,
                },
            ],
            releaseYear: 2003,
            sitePrice: 30000,
        },
        {
            companyName: "TechVision",
            owner: "Christopher Brown",
            sponsors: [
                {
                    surname: "Hall",
                    name: "William",
                    investment: 9000,
                },
                {
                    surname: "Young",
                    name: "Sophia",
                    investment: 15500,
                },
                {
                    surname: "King",
                    name: "Lucas",
                    investment: 15000,
                },
            ],
            releaseYear: 2004,
            sitePrice: 100000,
        },
    ];
    console.log(sites);
    //  загальну вартість усіх сайтів
    console.log("Загальну вартість усіх сайтів:");
    function getTotalSumOfSites(sites) {
        let sumSites = 0;
        for (const site of sites) {
            sumSites += site.sitePrice;
        }
        return sumSites;
    }
    const totalSumOfSites = getTotalSumOfSites(sites);
    console.log(totalSumOfSites);
    // кількість сайтів, що було зроблено між 2000 та 2009 рр.
    console.log("Кількість сайтів, що було зроблено між 2000 та 2009 рр.");
    function getSitesCountByYearRange(sites) {
        let count = 0;
        for (const site of sites) {
            if (site.releaseYear >= 2000 && site.releaseYear <= 2009)
                count++;
        }
        return count;
    }
    const sitesCountByYearRange = getSitesCountByYearRange(sites);
    console.log(sitesCountByYearRange);
    // кількість сайтів, де сума спонсорських вкладень була більшою за 100000
    console.log("Кількість сайтів, де сума спонсорських вкладень була більшою за 100000");
    function countSitesWithTotalSponsorshipAbove100000(sites) {
        return sites.reduce((count, site) => {
            const totalInvestment = site.sponsors.reduce((sum, sponsor) => sum + sponsor.investment, 0);
            return totalInvestment > 100000 ? count + 1 : count;
        }, 0);
    }
    const result = countSitesWithTotalSponsorshipAbove100000(sites);
    console.log(result);
    //  створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)
    console.log("Створити загальний список усіх спонсорів (поки можуть повторюватись, просто зібрати усі у масив)");
    function getSponsorsList(sites) {
        return sites.flatMap((obj) => obj.sponsors.map((key) => `${key.name} ${key.surname}`));
    }
    const sponsorsList = getSponsorsList(sites);
    console.log(sponsorsList);
    // знайти рік, коли прибуток був найбільшим
    console.log("Знайти рік, коли прибуток був найбільшим");
    function getYearOfMaxPriceSite(sites) {
        const maxPriceSite = sites.reduce((maxPrice, site) => {
            if (site.sitePrice > maxPrice.sitePrice) {
                return site;
            }
            return maxPrice;
        });
        return maxPriceSite.releaseYear;
    }
    const yearOfMaxPriceSite = getYearOfMaxPriceSite(sites);
    console.log(yearOfMaxPriceSite);
    // упорядкувати список за спаданням прибутку
    console.log("Упорядкувати список за спаданням прибутку");
    function getSortedOfSitesPrice(sites) {
        const copySites = sites.sort((a, b) => {
            return b.sitePrice - a.sitePrice;
        });
        return copySites;
    }
    const sortedOfSitesPrice = getSortedOfSitesPrice(sites);
    console.log(sortedOfSitesPrice);
    // Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000
    console.log("Створити 2 окремих списки з копіями об’єктів, що містять сайти з вартість до 10000 і більше 10000");
    console.log("до 10000");
    function getLitSitesByPriceDown10000(sites) {
        return sites.filter((site) => {
            const copySite = { ...site };
            if (copySite.sitePrice <= 10000)
                return copySite;
        });
    }
    const litSitesByPriceDown10000 = getLitSitesByPriceDown10000(sites);
    if (litSitesByPriceDown10000.length === 0) {
        console.log("Сайти з вартістю  до 10000 - відсутні.");
    }
    else {
        console.log(litSitesByPriceDown10000);
    }
    console.log("більше 10000");
    function getLitSitesByPriceUp10000(sites) {
        return sites.filter((site) => {
            const copySite = { ...site };
            if (copySite.sitePrice >= 10000)
                return copySite;
        });
    }
    const litSitesByPriceUp10000 = getLitSitesByPriceUp10000(sites);
    if (litSitesByPriceUp10000.length === 0) {
        console.log("Сайти з вартістю більше 10000 - відсутні.");
    }
    else {
        console.log(litSitesByPriceUp10000);
    }
    // Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.
    console.log("Задача 2. Розробити функцію, у яку передають об’єкт (день, місяць, рік). Визначити, який буде рік через N місяців.");
    const someData = { day: 20, month: 4, year: 2020 };
    const countMonth = 20;
    function getYearOfObj(object, month) {
        let newMonth = object.month + month;
        const countYear = Math.floor((newMonth - 1) / 12);
        return object.year + countYear;
    }
    const yearOfObj = getYearOfObj(someData, countMonth);
    console.log(`Через ${countMonth} місяців буде ${yearOfObj} рік.`);
    // Задача 3. Дано масив об’єктів з інформацією про товари
    // 1) Загальну вартість (нові ціни - price)
    // 2)Знайти кількість товарів, у яких ціна зменшилась (price < old_price).
    // 3) Товари, які доступні (sell_status:"available")
    // 4) сформувати новий список об”єктів тільки доступних  для продажу товарів, які міститимуть тільки ідентифікатор товару (id), нову ціну (price), стару ціну (old_price), та ціну у доларах (usd_price)
    console.log(" Задача 3. Дано масив об’єктів з інформацією про товари");
    let dataList = [
        {
            id: 344277463,
            old_price: 1395,
            old_usd_price: "37.70",
            price: 1099,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "29.70",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 363766641,
            old_price: 0,
            old_usd_price: "0.00",
            price: 90,
            min_month_price: 0,
            sell_status: "unavailable",
            status: "active",
            usd_price: "2.43",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 339273715,
            old_price: 38,
            old_usd_price: "1.03",
            price: 25,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "0.68",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 330746665,
            old_price: 3087,
            old_usd_price: "83.43",
            price: 2548,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "68.86",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 344972806,
            old_price: 699,
            old_usd_price: "18.89",
            price: 549,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "14.84",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 318302299,
            old_price: 0,
            old_usd_price: "0.00",
            price: 8500,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "229.73",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 361430565,
            old_price: 3500,
            old_usd_price: "94.59",
            price: 1999,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "54.03",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 14429030,
            old_price: 3339,
            old_usd_price: "90.24",
            price: 2999,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "81.05",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 56340912,
            old_price: 2094,
            old_usd_price: "56.59",
            price: 1776,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "48.00",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 315292225,
            old_price: 1799,
            old_usd_price: "48.62",
            price: 1499,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "40.51",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 28437961,
            old_price: 42999,
            old_usd_price: "1162.14",
            price: 33999,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "918.89",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 339896833,
            old_price: 6399,
            old_usd_price: "172.95",
            price: 5899,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "159.43",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 364354149,
            old_price: 1600,
            old_usd_price: "43.24",
            price: 1500,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "40.54",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: {
                id: 106,
                discount_price: 1300,
                title: "ціна по промокоду діє з 22.03 по 28.03",
                price_show_in_site_id: 5151,
                show_in_details: 1,
                show_in_catalog: 1,
                is_description: 1,
                description: "test",
                promo_code: "",
                url_for_image: "https://rozetka.com.ua/ua/promo/allgalaxies/",
                images: "",
                images_mobile: "",
                hide_price: 0,
            },
        },
        {
            id: 363184995,
            old_price: 0,
            old_usd_price: "0.00",
            price: 4499,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "121.59",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 98077846,
            old_price: 0,
            old_usd_price: "0.00",
            price: 3113,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "84.14",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 310694668,
            old_price: 0,
            old_usd_price: "0.00",
            price: 3000,
            min_month_price: 0,
            sell_status: "unavailable",
            status: "active",
            usd_price: "81.08",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 362812029,
            old_price: 0,
            old_usd_price: "0.00",
            price: 21700,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "586.49",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 361422708,
            old_price: 4100,
            old_usd_price: "110.81",
            price: 2699,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "72.95",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 318302257,
            old_price: 0,
            old_usd_price: "0.00",
            price: 8500,
            min_month_price: 0,
            sell_status: "unavailable",
            status: "active",
            usd_price: "229.73",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 310694498,
            old_price: 0,
            old_usd_price: "0.00",
            price: 2963,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "80.08",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 363651273,
            old_price: 5199,
            old_usd_price: "140.51",
            price: 4890,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "132.16",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 330747022,
            old_price: 3087,
            old_usd_price: "83.43",
            price: 2606,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "70.43",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 362617635,
            old_price: 4872,
            old_usd_price: "131.68",
            price: 2436,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "65.84",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
        {
            id: 363614439,
            old_price: 5199,
            old_usd_price: "140.51",
            price: 4890,
            min_month_price: 0,
            sell_status: "available",
            status: "active",
            usd_price: "132.16",
            pl_charge_pcs: 0,
            pl_use_instant_bonus: false,
            pl_premium_bonus_charge_pcs: 0,
            rests: -1,
            min_price: 0,
            max_price: 0,
            has_shops: false,
            info: null,
            show_in_site: null,
        },
    ];
    console.log(dataList);
    console.log("Загальну вартість (нові ціни - price)");
    function getTotalPriceSum(dataList) {
        return dataList.reduce((totalSum, product) => totalSum + product.price, 0);
    }
    const totalPriceSum = getTotalPriceSum(dataList);
    console.log(totalPriceSum);
    console.log("Знайти кількість товарів, у яких ціна зменшилась (price < old_price).");
    function getCountProductPriceDown(dataList) {
        let count = 0;
        for (const object of dataList) {
            if (object.price < object.old_price)
                count++;
        }
        return count;
    }
    const countProductPriceDown = getCountProductPriceDown(dataList);
    console.log(countProductPriceDown);
    console.log(`Товари, які доступні (sell_status:"available")`);
    function getAvailableProduct(dataList) {
        let availableProduct = dataList.filter((product) => {
            if (product.sell_status === "available")
                return product;
        });
        return availableProduct;
    }
    const availableProduct = getAvailableProduct(dataList);
    console.log(availableProduct);
    console.log("сформувати новий список об”єктів тільки доступних  для продажу товарів, які міститимуть тільки ідентифікатор товару (id), нову ціну (price), стару ціну (old_price), та ціну у доларах (usd_price)");
    function getNewDataList(func, dataList) {
        const availableProducts = func(dataList);
        const newDataList = availableProducts.map(({ id, price, old_price, usd_price }) => ({
            id,
            price,
            old_price,
            usd_price,
        }));
        return newDataList;
    }
    const newDataList = getNewDataList(getAvailableProduct, dataList);
    console.log(newDataList);
    document.write(`

  <div class="task__result">
   <p class="task__output">
      <code>Результати розв'язання задач виведено в консолі розробника (Developer Tools).</code>
    </p>
  </div>

  `);
}
//# sourceMappingURL=task1.js.map