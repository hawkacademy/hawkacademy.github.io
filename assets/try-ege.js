// Живое задание на странице ЕГЭ-2027: по одной задаче на каждый раздел приложения «ЕГЭ-2027».
// Подключается до assets/try.js: тот берёт задания отсюда, а ячейки, проверку и разбор рисует сам.
(function () {
  "use strict";

  function perms(digits) {
    if (digits.length < 2) return [digits];
    var out = [];
    for (var i = 0; i < digits.length; i++) {
      var rest = digits.slice(0, i) + digits.slice(i + 1);
      perms(rest).forEach(function (p) { out.push(digits.charAt(i) + p); });
    }
    return out;
  }

  var ru = {
    math: {
      number: "Профиль · задание 6",
      html: '<p>Найдите корень уравнения <span class="expr">log<sub>2</sub>(x + 3) = 4</span>.</p>',
      cells: 6,
      inputmode: "decimal",
      hint: "Число. Без «x =».",
      answers: ["13"],
      solution: "По определению логарифма x + 3 = 2⁴ = 16, значит x = 13. Проверка: x + 3 = 16 > 0 — корень подходит.",
      ruler: "📏 В бланк — только число: 13. Не «x = 13» и не «x=13»."
    },
    "math-base": {
      number: "База · задание 15",
      html: "<p>Футболка стоила 800 рублей. На распродаже её цену снизили на 15%. Сколько рублей стала стоить футболка?</p>",
      cells: 6,
      inputmode: "decimal",
      hint: "Число, без слова «рублей».",
      answers: ["680"],
      solution: "15% от 800 — это 800 · 0,15 = 120 рублей. Новая цена: 800 − 120 = 680. Быстрее: 800 · 0,85 = 680.",
      ruler: "📏 Единицы измерения в бланк не пишут: 680, а не «680 р.»."
    },
    russian: {
      number: "Задание 4",
      html: "<p>Укажите варианты ответов, в которых верно выделена буква, обозначающая ударный гласный звук.</p>" +
        '<ol class="task-options"><li>1) звонИт</li><li>2) тортЫ</li><li>3) кУхонный</li><li>4) дОговор</li><li>5) красИвее</li></ol>',
      cells: 5,
      inputmode: "numeric",
      hint: "Цифры подряд, без пробелов и запятых, в любом порядке.",
      answers: perms("135"),
      solution: "Верно: звонИт, кУхонный, красИвее. Ошибки в 2 и 4: правильно тОрты (ударение на основе во всех формах) и договОр.",
      ruler: "📏 Номера пишут подряд, без запятых и пробелов: 135. Порядок цифр здесь не важен."
    },
    english: {
      number: "Задание 19",
      html: "<p>Преобразуйте слово, напечатанное заглавными буквами, так, чтобы оно грамматически соответствовало содержанию предложения.</p>" +
        '<p lang="en"><b>By the time we got to the cinema, the film ___ .</b> <span class="expr">START</span></p>',
      cells: 12,
      inputmode: "text",
      hint: "Английскими буквами, без пробелов.",
      answers: ["hadstarted"],
      solution: "Фильм начался раньше, чем мы пришли: действие, завершённое к моменту в прошлом, — Past Perfect: had started.",
      ruler: "📏 Два слова пишут слитно, без пробела: HADSTARTED. Ошибка в одной букве — ответ не засчитают.",
      spaced: "Форма верная, но в бланке ЕГЭ слова пишут слитно, без пробела: HADSTARTED."
    },
    informatics: {
      number: "Задание 14",
      html: '<p>Значение выражения <span class="expr">4<sup>5</sup> + 2<sup>20</sup> − 16</span> записали в двоичной системе счисления.</p>' +
        "<p>Сколько единиц содержится в этой записи?</p>",
      cells: 4,
      inputmode: "numeric",
      hint: "Целое число.",
      answers: ["7"],
      solution: "4⁵ = 2¹⁰, 16 = 2⁴. Получаем 2²⁰ + 2¹⁰ − 2⁴. Разность 2¹⁰ − 2⁴ в двоичной записи — шесть единиц и четыре нуля: 1111110000. Плюс одна единица от 2²⁰: всего 7.",
      ruler: "📏 В ответ — только число: 7. На экзамене такое считают и в Python: bin(4**5 + 2**20 - 16).count('1')."
    },
    social: {
      number: "Задание 1",
      html: "<p>Ниже приведён перечень терминов. Все они, за исключением двух, относятся к понятию «рынок». Найдите два термина, «выпадающих» из общего ряда.</p>" +
        '<ol class="task-options"><li>1) конкуренция</li><li>2) спрос</li><li>3) предложение</li><li>4) цена</li><li>5) референдум</li><li>6) импичмент</li></ol>',
      cells: 4,
      inputmode: "numeric",
      hint: "Две цифры подряд, в любом порядке.",
      answers: ["56", "65"],
      solution: "Конкуренция, спрос, предложение и цена — понятия рынка. Референдум и импичмент — из политики: это голосование граждан и отрешение президента от должности.",
      ruler: "📏 Цифры подряд, без запятых: 56. Порядок здесь не важен."
    },
    biology: {
      number: "Задание 3",
      html: "<p>В молекуле ДНК на долю нуклеотидов с гуанином приходится 18%. Определите процентное содержание нуклеотидов с тимином в этой молекуле.</p>",
      cells: 4,
      inputmode: "numeric",
      hint: "Только число, без знака %.",
      answers: ["32"],
      solution: "По правилу комплементарности Г = Ц = 18%, вместе 36%. На А и Т остаётся 100 − 36 = 64%, а А = Т, значит тимина 64 : 2 = 32%.",
      ruler: "📏 В бланк — число без знака процента: 32."
    },
    chemistry: {
      number: "Задание 26",
      html: "<p>Вычислите массу хлорида натрия, которую нужно взять для приготовления 250 г раствора с массовой долей соли 8%.</p>" +
        "<p>Ответ дайте в граммах с точностью до целых.</p>",
      cells: 5,
      inputmode: "decimal",
      hint: "Число, без единиц измерения.",
      answers: ["20"],
      solution: "m(соли) = m(раствора) · ω = 250 · 0,08 = 20 г.",
      ruler: "📏 Единицы не пишут, точность — как просят в задании: 20."
    }
  };

  var en = {
    math: {
      number: "Profile · task 6",
      html: '<p>Solve the equation <span class="expr">log<sub>2</sub>(x + 3) = 4</span>.</p>',
      cells: 6,
      inputmode: "decimal",
      hint: "A number, without “x =”.",
      answers: ["13"],
      solution: "By the definition of a logarithm, x + 3 = 2⁴ = 16, so x = 13. Check: x + 3 = 16 > 0, so the root is valid.",
      ruler: "📏 Only the number goes on the answer sheet: 13, not “x = 13”."
    },
    "math-base": {
      number: "Basic · task 15",
      html: "<p>A T-shirt cost 800 roubles. In the sale its price was cut by 15%. How many roubles does the T-shirt cost now?</p>",
      cells: 6,
      inputmode: "decimal",
      hint: "A number, without “roubles”.",
      answers: ["680"],
      solution: "15% of 800 is 800 · 0.15 = 120 roubles. New price: 800 − 120 = 680. Faster: 800 · 0.85 = 680.",
      ruler: "📏 Units are never written on the answer sheet: 680, not “680 roubles”."
    },
    russian: {
      number: "Task 4",
      html: "<p>Which options have the stressed vowel marked correctly (capital letter)?</p>" +
        '<ol class="task-options" lang="ru"><li>1) звонИт</li><li>2) тортЫ</li><li>3) кУхонный</li><li>4) дОговор</li><li>5) красИвее</li></ol>',
      cells: 5,
      inputmode: "numeric",
      hint: "Digits in a row, no spaces or commas, any order.",
      answers: perms("135"),
      solution: "Correct: звонИт, кУхонный, красИвее. Options 2 and 4 are wrong: it is тОрты (the stress stays on the stem) and договОр.",
      ruler: "📏 Digits go in a row, with no commas or spaces: 135. The order does not matter here."
    },
    english: {
      number: "Task 19",
      html: "<p>Transform the word in capitals so that it fits the sentence grammatically.</p>" +
        '<p><b>By the time we got to the cinema, the film ___ .</b> <span class="expr">START</span></p>',
      cells: 12,
      inputmode: "text",
      hint: "English letters, no spaces.",
      answers: ["hadstarted"],
      solution: "The film began before we arrived: an action finished before a moment in the past takes the Past Perfect, had started.",
      ruler: "📏 The two words are written together, with no space: HADSTARTED. A single wrong letter and the answer does not count.",
      spaced: "The form is right, but on the EGE answer sheet the words are written together, with no space: HADSTARTED."
    },
    informatics: {
      number: "Task 14",
      html: '<p>The value of <span class="expr">4<sup>5</sup> + 2<sup>20</sup> − 16</span> is written in binary.</p>' +
        "<p>How many ones does this binary number contain?</p>",
      cells: 4,
      inputmode: "numeric",
      hint: "A whole number.",
      answers: ["7"],
      solution: "4⁵ = 2¹⁰ and 16 = 2⁴, so the value is 2²⁰ + 2¹⁰ − 2⁴. In binary, 2¹⁰ − 2⁴ is six ones followed by four zeros: 1111110000. Add one more one for 2²⁰: 7 in total.",
      ruler: "📏 Only the number: 7. At the exam you can also count it in Python: bin(4**5 + 2**20 - 16).count('1')."
    },
    social: {
      number: "Task 1",
      html: "<p>All of these terms but two belong to the concept of “the market”. Find the two that do not fit.</p>" +
        '<ol class="task-options"><li>1) competition</li><li>2) demand</li><li>3) supply</li><li>4) price</li><li>5) referendum</li><li>6) impeachment</li></ol>',
      cells: 4,
      inputmode: "numeric",
      hint: "Two digits in a row, any order.",
      answers: ["56", "65"],
      solution: "Competition, demand, supply and price are market concepts. A referendum and impeachment belong to politics: a popular vote and removing a president from office.",
      ruler: "📏 Digits in a row, with no commas: 56. The order does not matter here."
    },
    biology: {
      number: "Task 3",
      html: "<p>Guanine nucleotides make up 18% of a DNA molecule. What percentage of its nucleotides contain thymine?</p>",
      cells: 4,
      inputmode: "numeric",
      hint: "A number only, without %.",
      answers: ["32"],
      solution: "By complementarity G = C = 18%, 36% together. A and T share the remaining 100 − 36 = 64%, and A = T, so thymine is 64 : 2 = 32%.",
      ruler: "📏 The number goes on the sheet without the percent sign: 32."
    },
    chemistry: {
      number: "Task 26",
      html: "<p>Calculate the mass of sodium chloride needed to make 250 g of a solution with a salt mass fraction of 8%.</p>" +
        "<p>Give the answer in grams, to the nearest whole number.</p>",
      cells: 5,
      inputmode: "decimal",
      hint: "A number, without units.",
      answers: ["20"],
      solution: "m(salt) = m(solution) · ω = 250 · 0.08 = 20 g.",
      ruler: "📏 No units, and round as the task says: 20."
    }
  };

  window.tryTasks = { ru: ru, en: en };
})();
