(() => {
  const $ = id => document.getElementById(id);
  const page = document.body.dataset.collection === "cart" ? "cart" : "favorites";
  const roTypes = {
    All: "Toate produsele", Interior: "Uși de interior", Exterior: "Uși de exterior", Hardware: "Feronerie",
    Handles: "Mânere", Knobs: "Butoane de ușă", Hinges: "Balamale", Locks: "Încuietori", Latches: "Zăvoare",
    "Pull Handles": "Mânere tip bară", "Door Stops": "Opritoare de ușă", Closers: "Amortizoare", Hooks: "Cârlige",
    Escutcheons: "Rozete", "Interior panel": "Uși cu panouri", "Flush interior": "Uși plane",
    "French double": "Uși duble în stil franțuzesc", "Barn sliding": "Uși glisante de tip hambar",
    "Glass sliding": "Uși glisante din sticlă", "Pivot entry": "Uși de intrare cu pivot",
    "Security entry": "Uși de intrare antiefracție", "Garage sectional": "Uși secționale de garaj",
    "Folding interior": "Uși interioare pliabile", "Dutch exterior": "Uși olandeze pentru exterior"
  };
  const ruTypes = { All:"Все товары", Interior:"Межкомнатные двери", Exterior:"Входные двери", Hardware:"Фурнитура", Handles:"Ручки", Knobs:"Дверные ручки-кнопки", Hinges:"Петли", Locks:"Замки", Latches:"Защёлки", "Pull Handles":"Ручки-скобы", "Door Stops":"Ограничители двери", Closers:"Доводчики", Hooks:"Крючки", Escutcheons:"Накладки на замок", "Interior panel":"Филёнчатые двери", "Flush interior":"Гладкие межкомнатные двери", "French double":"Двустворчатые французские двери", "Barn sliding":"Амбарные раздвижные двери", "Glass sliding":"Раздвижные стеклянные двери", "Pivot entry":"Поворотные входные двери", "Security entry":"Защитные входные двери", "Garage sectional":"Секционные гаражные ворота", "Folding interior":"Складные межкомнатные двери", "Dutch exterior":"Голландские входные двери" };
  function russianName(name, subtype, kind) {
    if (kind !== "hardware") {
      const kinds = {"Interior panel":"Филёнчатая межкомнатная дверь","Flush interior":"Гладкая межкомнатная дверь","French double":"Двустворчатая французская дверь","Barn sliding":"Амбарная раздвижная дверь","Glass sliding":"Раздвижная стеклянная дверь","Pivot entry":"Поворотная входная дверь","Security entry":"Защитная входная дверь","Garage sectional":"Секционные гаражные ворота","Folding interior":"Складная межкомнатная дверь","Dutch exterior":"Голландская входная дверь"};
      const finish = name.startsWith("Oak") ? "отделка под дуб" : name.startsWith("Walnut") ? "отделка под орех" : name.startsWith("Ivory") ? "отделка цвета слоновой кости" : name.startsWith("Sage") ? "шалфейная отделка" : "графитовая отделка";
      return `${kinds[subtype] || "Дверь"} — ${finish}`;
    }
    const finish = name.startsWith("Brushed Brass") ? "латунь с матовой отделкой" : name.startsWith("Matte Black") ? "матовый чёрный" : name.startsWith("Polished Chrome") ? "полированный хром" : name.startsWith("Satin Nickel") ? "сатинированный никель" : "состаренная бронза";
    const design = [["Arc Handle","Дугообразная ручка"],["Grove Handle","Ручка модели Grove"],["Forma Handle","Ручка модели Forma"],["Luna Handle","Ручка модели Luna"],["Sculpt Handle","Скульптурная ручка"],["Round Knob","Круглая ручка-кнопка"],["Mushroom Knob","Ручка-кнопка грибовидной формы"],["Fluted Knob","Рифлёная ручка-кнопка"],["Octagonal Knob","Восьмиугольная ручка-кнопка"],["Porcelain Knob","Фарфоровая ручка-кнопка"],["Butt Hinge","Карточная петля"],["Ball Bearing Hinge","Петля с подшипником"],["Concealed Hinge","Скрытая петля"],["Adjustable Hinge","Регулируемая петля"],["Flush Hinge","Потайная петля"],["Deadbolt Lock","Замок с ригелем"],["Mortise Lock","Врезной замок"],["Privacy Lock","Замок для санузла"],["Passage Lock","Проходной замок"],["Keyed Entry Lock","Входной замок с ключом"],["Tubular Latche","Трубчатая защёлка"],["Roller Latche","Роликовая защёлка"],["Magnetic Latche","Магнитная защёлка"],["Privacy Latche","Защёлка для санузла"],["Cabinet Latche","Мебельная защёлка"],["Square Bar Pull Handle","Квадратная ручка-скоба"],["Round Bar Pull Handle","Круглая ручка-скоба"],["Back to Back Pull Handle","Двусторонняя ручка-скоба"],["Recessed Pull Handle","Врезная ручка-скоба"],["D Pull Pull Handle","D-образная ручка-скоба"],["Floor Mount Door Stop","Напольный ограничитель двери"],["Wall Mount Door Stop","Настенный ограничитель двери"],["Magnetic Door Stop","Магнитный ограничитель двери"],["Dome Door Stop","Купольный ограничитель двери"],["Cylinder Door Stop","Цилиндрический ограничитель двери"],["Compact Closer","Компактный доводчик"],["Overhead Closer","Верхний дверной доводчик"],["Concealed Closer","Скрытый доводчик"],["Heavy Duty Closer","Усиленный доводчик"],["Adjustable Closer","Регулируемый доводчик"],["Single Robe Hook","Одинарный крючок для одежды"],["Double Robe Hook","Двойной крючок для одежды"],["Coat Hook","Крючок для одежды"],["Hat and Coat Hook","Крючок для шляп и одежды"],["Utility Hook","Универсальный крючок"],["Round Keyhole Escutcheon","Круглая накладка на замочную скважину"],["Square Keyhole Escutcheon","Квадратная накладка на замочную скважину"],["Euro Profile Escutcheon","Накладка под евроцилиндр"],["Privacy Turn Escutcheon","Накладка с поворотной заверткой"],["Slim Round Escutcheon","Тонкая круглая накладка"]].find(([key]) => name.includes(key));
    return `${design ? design[1] : (ruTypes[subtype] || "Фурнитура")} — ${finish}`;
  }
  const text = {
    en: {
      favorites: { title: "Your favorites", eyebrow: "YOUR OPEN DOORS LIST", intro: "A closer look at the doors and hardware you have saved.", count: n => `${n} saved ${n === 1 ? "product" : "products"}`, emptyTitle: "No favorites yet", emptyCopy: "Save a door or hardware piece and it will be waiting here.", switch: "Your cart", fullDetails: "Full product details", remove: "Remove from favorites", add: "Add to cart", shop: "Shop doors", explore: "Explore the collection", footer: "OpenDoors. Quality doors, hardware, and fittings for every home." },
      cart: { title: "Your cart", eyebrow: "YOUR OPEN DOORS ORDER", intro: "Review your selected doors and hardware before continuing.", count: n => `${n} item${n === 1 ? "" : "s"} in your cart`, emptyTitle: "Your cart is empty", emptyCopy: "Explore the collection and add products to get started.", switch: "Your favorites", fullDetails: "Full product details", remove: "Remove", add: "Add one", subtract: "Remove one", shop: "Shop doors", explore: "Explore the collection", total: "Order total", demo: "Checkout is a demo feature on this test site.", footer: "OpenDoors. Quality doors, hardware, and fittings for every home." }
    },
    ro: {
      favorites: { title: "Produsele tale preferate", eyebrow: "LISTA TA OPENDOORS", intro: "Descoperă din nou ușile și accesoriile pe care le-ai salvat.", count: n => `${n} ${n === 1 ? "produs salvat" : "produse salvate"}`, emptyTitle: "Nu ai încă produse preferate", emptyCopy: "Salvează o ușă sau un accesoriu, iar produsul va apărea aici.", switch: "Coșul tău", fullDetails: "Vezi detaliile produsului", remove: "Elimină din favorite", add: "Adaugă în coș", shop: "Vezi produsele", explore: "Descoperă colecția", footer: "OpenDoors. Uși și accesorii de calitate pentru fiecare locuință." },
      cart: { title: "Coșul tău", eyebrow: "COMANDA TA OPENDOORS", intro: "Verifică ușile și accesoriile selectate înainte de a continua.", count: n => `${n} ${n === 1 ? "produs în coș" : "produse în coș"}`, emptyTitle: "Coșul tău este gol", emptyCopy: "Descoperă colecția și adaugă produse pentru a începe.", switch: "Produse preferate", fullDetails: "Vezi detaliile produsului", remove: "Elimină", add: "Adaugă unul", subtract: "Elimină unul", shop: "Vezi produsele", explore: "Descoperă colecția", total: "Total comandă", demo: "Finalizarea comenzii este demonstrativă pe acest site de test.", footer: "OpenDoors. Uși și accesorii de calitate pentru fiecare locuință." }
    }
  };
  text.ru = {
    favorites: { title:"Избранное", eyebrow:"ВАШ СПИСОК OPENDOORS", intro:"Сохранённые двери и фурнитура всегда под рукой.", count:n=>`${n} ${n===1?"сохранённый товар":"сохранённых товаров"}`, emptyTitle:"В избранном пока пусто", emptyCopy:"Добавьте дверь или фурнитуру в избранное — они появятся здесь.", switch:"Корзина", fullDetails:"Подробнее о товаре", remove:"Удалить из избранного", add:"В корзину", shop:"В каталог", explore:"Перейти в каталог", footer:"OpenDoors. Качественные двери и фурнитура для каждого дома." },
    cart: { title:"Корзина", eyebrow:"ВАШ ЗАКАЗ OPENDOORS", intro:"Проверьте выбранные двери и фурнитуру перед оформлением заказа.", count:n=>`${n} ${n===1?"товар":"товаров"} в корзине`, emptyTitle:"Корзина пуста", emptyCopy:"Откройте каталог и добавьте товары, чтобы начать.", switch:"Избранное", fullDetails:"Подробнее о товаре", remove:"Удалить", add:"Добавить", subtract:"Убрать", shop:"В каталог", explore:"Перейти в каталог", total:"Итого", demo:"Оформление заказа работает только в демонстрационном режиме.", footer:"OpenDoors. Качественные двери и фурнитура для каждого дома." }
  };
  const read = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
    catch { return fallback; }
  };
  const products = read("opendoors-products", []);
  if (localStorage.getItem("opendoors-pricing-version") !== window.OpenDoorsPricing.version) {
    window.OpenDoorsPricing.apply(products);
    localStorage.setItem("opendoors-products", JSON.stringify(products));
    localStorage.setItem("opendoors-currency", "MDL");
    localStorage.setItem("opendoors-pricing-version", window.OpenDoorsPricing.version);
  }
  let cart = read("opendoors-cart", {});
  let dimensions = read("opendoors-cart-dimensions", {});
  let favorites = new Set(read("opendoors-wishlist", []));
  let language = new URLSearchParams(location.search).get("lang") || localStorage.getItem("opendoors-language") || "en";
  if (!["en", "ro", "ru"].includes(language)) language = "en";

  function productHref(p) {
    const params = new URLSearchParams({ name: p[0], roName: p[6] || p[0], ruName: russianName(p[0], p[4] || p[1], p[5] || "door"), type: p[1], price: p[2], currency: "MDL", image: p[3], lang: language, kind: p[5] || "door", subtype: p[4] || "" });
    return `product.html?${params.toString()}`;
  }
  function saveCart() {
    localStorage.setItem("opendoors-cart", JSON.stringify(cart));
    localStorage.setItem("opendoors-cart-dimensions", JSON.stringify(dimensions));
  }
  const formatPrice = amount => `${new Intl.NumberFormat(language === "ro" ? "ro-MD" : language === "ru" ? "ru-MD" : "en-MD").format(amount)} MDL`;
  function render() {
    const copy = text[language][page];
    const items = page === "favorites"
      ? products.filter(product => favorites.has(product[0])).map(product => ({ product, quantity: 1 }))
      : Object.entries(cart).map(([name, quantity]) => ({ product: products.find(product => product[0] === name), quantity })).filter(item => item.product && item.quantity > 0);
    document.documentElement.lang = language;
    document.title = `${copy.title} - OpenDoors`;
    document.documentElement.lang = language;
    $("language-select").value = language;
    $("language-select").setAttribute("aria-label", language === "ru" ? "Выберите язык" : language === "ro" ? "Alege limba" : "Choose language");
    document.querySelector(".language-picker span").textContent = language === "ru" ? "Язык" : language === "ro" ? "Limba" : "Language";
    $("footer-tagline").textContent = language === "ru" ? "OpenDoors. Качественные двери и фурнитура для каждого дома." : language === "ro" ? "OpenDoors. Uși și accesorii pentru fiecare locuință." : "OpenDoors. Quality doors, hardware, and fittings for every home.";
    $("test-site-note").textContent = language === "ru" ? "OpenDoors — демонстрационный сайт. Товары, цены и заказы представлены только для демонстрации." : language === "ro" ? "OpenDoors este un site demonstrativ. Produsele, prețurile și comenzile sunt prezentate doar în scop demonstrativ." : "OpenDoors is a demo website. Products, prices, and orders are shown for demonstration only.";
    document.querySelector(".social-links").setAttribute("aria-label", language === "ru" ? "Социальные сети" : language === "ro" ? "Rețele sociale" : "Social media");
    $("language-select").value = language;
    $("language-select").setAttribute("aria-label", language === "ru" ? "Выберите язык" : language === "ro" ? "Alege limba" : "Choose language");
    $("collection-switch").textContent = copy.switch;
    $("collection-switch").href = `${page === "cart" ? "favorites" : "cart"}.html?lang=${language}`;
    $("shop-return").textContent = copy.shop;
    $("shop-return").href = `index.html?lang=${language}#shop`;
    $("collection-eyebrow").textContent = copy.eyebrow;
    $("collection-title").textContent = copy.title;
    $("collection-intro").textContent = copy.intro;
    $("collection-count").textContent = copy.count(items.reduce((sum, item) => sum + item.quantity, 0));
    $("empty-title").textContent = copy.emptyTitle;
    $("empty-copy").textContent = copy.emptyCopy;
    $("empty-shop-link").textContent = copy.explore;
    $("empty-shop-link").href = `index.html?lang=${language}#shop`;
    $("collection-grid").replaceChildren();
    $("collection-empty").hidden = items.length > 0;
    if (page === "cart") {
      $("collection-total").hidden = items.length === 0;
      $("checkout-section").hidden = items.length === 0;
      $("total-label").textContent = copy.total;
      $("demo-checkout-note").textContent = copy.demo;
      const checkoutText = language === "ro" ? {
        title: "Finalizarea comenzii", intro: "Adaugă datele de livrare și alege o metodă demonstrativă de plată.", name: "Nume complet", email: "E-mail", address: "Adresa de livrare", city: "Oraș", cityPlaceholder: "Selectează orașul", payment: "Metoda de plată", demo: "Plată demonstrativă (fără taxare)", delivery: "Plată la livrare (demonstrativ)", submit: "Trimite comanda demonstrativă", safety: "Finalizare demonstrativă. Nu se procesează nicio plată și nu sunt solicitate datele cardului.", success: "Comanda demonstrativă a fost înregistrată. Nu a fost efectuată nicio plată."
      } : {
        title: "Checkout", intro: "Add delivery details and choose a demo payment method.", name: "Full name", email: "Email", address: "Delivery address", city: "City", cityPlaceholder: "Choose a city", payment: "Payment method", demo: "Demo payment (no charge)", delivery: "Pay on delivery (demo)", submit: "Place demo order", safety: "Demo checkout only. No payment is processed and no card details are requested.", success: "Your demo order has been recorded. No payment was made."
      };
      if (language === "ru") Object.assign(checkoutText, { title:"Оформление заказа", intro:"Укажите данные для доставки и выберите демонстрационный способ оплаты.", name:"Имя и фамилия", email:"Электронная почта", address:"Адрес доставки", city:"Город", cityPlaceholder:"Выберите город", payment:"Способ оплаты", demo:"Демонстрационная оплата (без списания средств)", delivery:"Оплата при доставке (демо)", submit:"Оформить демонстрационный заказ", safety:"Демонстрационное оформление: оплата не проводится, данные банковской карты не запрашиваются.", success:"Демонстрационный заказ зарегистрирован. Оплата не производилась." });
      $("checkout-title").textContent = checkoutText.title;
      $("checkout-intro").textContent = checkoutText.intro;
      $("checkout-name-label").textContent = checkoutText.name;
      $("checkout-email-label").textContent = checkoutText.email;
      $("checkout-address-label").textContent = checkoutText.address;
      $("checkout-city-label").textContent = checkoutText.city;
      $("checkout-city").options[0].textContent = checkoutText.cityPlaceholder;
      $("payment-label").textContent = checkoutText.payment;
      $("payment-demo-label").textContent = checkoutText.demo;
      $("payment-delivery-label").textContent = checkoutText.delivery;
      $("checkout-submit").textContent = checkoutText.submit;
      $("checkout-safety-note").textContent = checkoutText.safety;
      $("checkout-form").dataset.success = checkoutText.success;
    }

    let total = 0;
    for (const { product, quantity } of items) {
      const [name, category, price, image, subtype, kind, romanianName] = product;
      const title = language === "ru" ? russianName(name, subtype, kind) : language === "ro" ? (romanianName || name) : name;
      const type = language === "ru" ? (ruTypes[subtype || category] || subtype || category) : language === "ro" ? (roTypes[subtype || category] || subtype || category) : (subtype || category);
      const card = document.createElement("article");
      card.className = "collection-card";
      const photoLink = document.createElement("a");
      photoLink.className = "collection-card-image-link";
      photoLink.href = productHref(product);
      const photo = document.createElement("img");
      photo.src = image;
      photo.alt = title;
      photo.loading = "lazy";
      photoLink.append(photo);
      const detailsBlock = document.createElement("div");
      detailsBlock.className = "collection-card-details";
      const typeLabel = document.createElement("span");
      typeLabel.className = "collection-card-type";
      typeLabel.textContent = type;
      const heading = document.createElement("h2");
      heading.textContent = title;
      const priceLine = document.createElement("p");
      priceLine.className = "collection-card-price";
      priceLine.textContent = formatPrice(price);
      detailsBlock.append(typeLabel, heading, priceLine);
      if (page === "cart" && dimensions[name]) {
        const dimension = document.createElement("p");
        dimension.className = "collection-card-dimension";
        dimension.textContent = `${language === "ru" ? "Размер" : language === "ro" ? "Dimensiune" : "Size"}: ${dimensions[name]}`;
        detailsBlock.append(dimension);
      }
      const actions = document.createElement("div");
      actions.className = "collection-card-actions";
      const fullDetails = document.createElement("a");
      fullDetails.className = "button garage-style collection-detail-link";
      fullDetails.href = productHref(product);
      fullDetails.textContent = copy.fullDetails;
      actions.append(fullDetails);
      if (page === "favorites") {
        const addToCart = document.createElement("button");
        addToCart.type = "button";
        addToCart.className = "collection-secondary-action";
        addToCart.textContent = copy.add;
        addToCart.addEventListener("click", () => {
          cart[name] = (cart[name] || 0) + 1;
          saveCart();
          addToCart.textContent = language === "ru" ? "Добавлено в корзину" : language === "ro" ? "Adăugat în coș" : "Added to cart";
          window.setTimeout(render, 900);
        });
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "collection-remove-action";
        remove.textContent = copy.remove;
        remove.addEventListener("click", () => {
          favorites.delete(name);
          localStorage.setItem("opendoors-wishlist", JSON.stringify([...favorites]));
          render();
        });
        actions.append(addToCart, remove);
      } else {
        const quantityControl = document.createElement("div");
        quantityControl.className = "collection-quantity";
        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.setAttribute("aria-label", copy.subtract);
        const quantityLabel = document.createElement("span");
        quantityLabel.textContent = String(quantity);
        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", copy.add);
        minus.addEventListener("click", () => {
          cart[name] = Math.max(0, (cart[name] || 0) - 1);
          if (!cart[name]) { delete cart[name]; delete dimensions[name]; }
          saveCart(); render();
        });
        plus.addEventListener("click", () => { cart[name] = (cart[name] || 0) + 1; saveCart(); render(); });
        quantityControl.append(minus, quantityLabel, plus);
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "collection-remove-action";
        remove.textContent = copy.remove;
        remove.addEventListener("click", () => { delete cart[name]; delete dimensions[name]; saveCart(); render(); });
        actions.append(quantityControl, remove);
      }
      card.append(photoLink, detailsBlock, actions);
      $("collection-grid").append(card);
      total += price * quantity;
    }
    if (page === "cart") $("total-value").textContent = formatPrice(total);
  }

  $("language-select").addEventListener("change", event => {
    language = ["ro", "ru"].includes(event.target.value) ? event.target.value : "en";
    localStorage.setItem("opendoors-language", language);
    render();
  });
  if (page === "cart") {
    $("checkout-form").addEventListener("submit", event => {
      event.preventDefault();
      const result = $("checkout-result");
      result.textContent = event.currentTarget.dataset.success;
      result.hidden = false;
    });
  }
  render();
})();
