function hisobla() {
  const water = parseFloat(document.getElementById("water").value);
  const sleep = parseFloat(document.getElementById("sleep").value);
  const exercise = parseFloat(document.getElementById("exercise").value);
  const food = document.getElementById("food").value;
  const stress = document.getElementById("stress").value;
  const relax = document.getElementById("relax").value;
  const screen = parseFloat(document.getElementById("screen").value);
  const mood = document.getElementById("mood").value;

  // Hamma maydonlarni to'ldirishni tekshirish
  if (isNaN(water) || isNaN(sleep) || isNaN(exercise) || isNaN(screen)) {
    alert("Iltimos, barcha raqamli maydonlarni to‘ldiring!");
    return;
  }

  let score = 0;

  // Har bir parametrni tekshirib, ballarni hisoblash
  if (water >= 2) score += 10;
  if (sleep >= 7 && sleep <= 9) score += 10;
  if (exercise >= 30) score += 10;
  if (food === "yaxshi") score += 10;
  if (stress === "past") score += 10;
  if (relax === "ha") score += 10;
  if (screen <= 4) score += 10;
  if (mood === "yaxshi") score += 10;

  let holat = "";
  let maslahat = "";

  // Holatni aniqlash
  if (score >= 70) {
    holat = "🌟 A’lo holat!";
    maslahat = "Siz sog‘lom turmush tarzini mukammal ushlab turibsiz. Davom eting!";
  } else if (score >= 40) {
    holat = "🙂 O‘rtacha holat.";
    maslahat = "Ko‘proq dam olish va sog‘lom ovqatlanishga e’tibor bering.";
  } else {
    holat = "⚠️ E’tibor kerak!";
    maslahat = "Sog‘lom odatlarni yo‘lga qo‘yish va stressni kamaytirish muhim.";
  }

  // Natijalarni HTML ga joylash
  const natija = document.getElementById("natija");
  natija.innerHTML = `
    <h3>${holat}</h3>
    <p>${maslahat}</p>
    <p><strong>Umumiy sog‘lomlik balli:</strong> ${score}/80</p>
  `;

  // Tarixni saqlash va chizma uchun ma'lumotlarni qo'shish
  const tarix = JSON.parse(localStorage.getItem("tarix")) || [];
  tarix.push({ date: new Date().toLocaleDateString(), score });
  localStorage.setItem("tarix", JSON.stringify(tarix));

  // Chizma funksiyasini chaqirish
  chizma();
}

function chizma() {
  const tarix = JSON.parse(localStorage.getItem("tarix")) || [];
  const labels = tarix.map(item => item.date);
  const data = tarix.map(item => item.score);

  const ctx = document.getElementById("chart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [{
        label: "Sog‘lomlik indeksi",
        data: data,
        borderColor: "#00ffb3",
        borderWidth: 3,
        fill: true,
        backgroundColor: "rgba(0,255,179,0.3)"
      }]
    },
    options: {
      scales: { y: { beginAtZero: true, max: 80 } },
      plugins: { legend: { display: false } }
    }
  });
}
