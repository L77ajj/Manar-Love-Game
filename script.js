let currentQuestion = 0;
let hearts = 0;

const questions = [
  {
    text: "شنوّة إنتِ بالنسبة ليا؟",
    answers: ["حياتي 💍", "صديقتي 😅", "جارتي 😂"],
    correct: 0
  },
  {
    text: "شنوّة أغلى حاجة عندي في الدنيا؟",
    answers: ["إنتِ ❤️", "الفلوس 💸", "التليفون 📱"],
    correct: 0
  },
  {
    text: "قدّاش نحبّك؟",
    answers: ["شوية 😅", "برشا برشا ❤️", "ما نعرفش 🤨"],
    correct: 1
  },
  {
    text: "وقتلي يسئلوني شنية اكثر حاجة تحبها، شنوّة أول حاجة تجي في بالي؟",
    answers: ["القهوة ☕", "إنتِ 😘", "النوم 😴"],
    correct: 1
  },
  {
    text: "شنوّة أكثر حاجة تعجبني فيك؟",
    answers: ["جمالك 😍", "قلبك ❤️", "الكل مع بعضو 💕"],
    correct: 2
  }
];

// Screen switch
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// Start game
function startGame() {
  showScreen("quizScreen");
  startFlowers();
  loadQuestion();
}

// Load question
function loadQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("questionText").innerText = q.text;
  document.getElementById("answer1").innerText = q.answers[0];
  document.getElementById("answer2").innerText = q.answers[1];
  document.getElementById("answer3").innerText = q.answers[2];
}

// Check answer
function checkAnswer(index) {
  if (index === questions[currentQuestion].correct) {
    alert("صحّ 😍 نحبّك برشا ❤️");
    currentQuestion++;

    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showScreen("heartScreen");
      createHearts();
    }
  } else {
    alert("غلط 😄 ركّز شوية يا قلبي");
  }
}

// Hearts mini-game
function createHearts() {
  const area = document.getElementById("gameArea");
  area.innerHTML = "";
  hearts = 0;

  for (let i = 0; i < 5; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 80 + "%";
    heart.style.top = Math.random() * 80 + "%";

    heart.onclick = () => {
      heart.remove();
      hearts++;
      if (hearts === 5) {
        showScreen("endScreen");
      }
    };

    area.appendChild(heart);
  }
}

// Falling flowers
function startFlowers() {
  setInterval(() => {
    const flower = document.createElement("div");
    flower.className = "flower";
    flower.innerHTML = "🌸";
    flower.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(flower);

    setTimeout(() => flower.remove(), 6000);
  }, 700);
}