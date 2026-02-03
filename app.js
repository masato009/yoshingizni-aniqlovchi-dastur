function updateDays() {
  const month = parseInt(document.getElementById("month").value);
  const daySelect = document.getElementById("day");
  daySelect.innerHTML = '<option value="">Kun tanlang</option>';

  if (!month) return;

  // Har oyga mos kunlar soni
  const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const totalDays = daysInMonth[month - 1];

  for (let i = 1; i <= totalDays; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.textContent = i;
    daySelect.appendChild(option);
  }
}

function showBirthday() {
  const year = parseInt(document.getElementById("year").value);
  const month = parseInt(document.getElementById("month").value);
  const day = parseInt(document.getElementById("day").value);
  const result = document.getElementById("result");

  if (!year || !month || !day) {
    result.innerHTML = "Iltimos, barcha maydonlarni to‘ldiring!";
    return;
  }

  // Fevral 30–31 tekshiruvi
  if (month === 2 && day > 29) {
    result.innerHTML = "Fevral oyida bunday sana mavjud emas!";
    return;
  }

  // 30 kunlik oylar tekshiruvi
  if ([4, 6, 9, 11].includes(month) && day > 30) {
    result.innerHTML = "Bu oyda 31-kun mavjud emas!";
    return;
  }

  // Yosh hisoblash
  const now = new Date();
  let age = now.getFullYear() - year;
  const hasBirthdayPassed =
    now.getMonth() > (month - 1) ||
    (now.getMonth() === (month - 1) && now.getDate() >= day);
  if (!hasBirthdayPassed) age--;

  const months = [
    "yanvar", "fevral", "mart", "aprel", "may", "iyun",
    "iyul", "avgust", "sentyabr", "oktyabr", "noyabr", "dekabr"
  ];

  const monthName = months[month - 1];

  result.innerHTML = `Siz ${year}-yil ${day}-${monthName} kuni tug‘ilgansiz.<br>
  Hozirda sizning yoshingiz: <b>${age}</b> yosh.`;
}
