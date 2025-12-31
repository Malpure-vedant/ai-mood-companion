const moodData = { happy: 0, sad: 0, stressed: 0, tired: 0, excited: 0 };


function sendMood(mood) {
moodData[mood]++;


const messages = {
happy: "You're glowing today ✨",
sad: "It's okay to feel low 💙",
stressed: "Slow down and breathe 🌿",
tired: "Rest is productive 😴",
excited: "Your energy is infectious 🚀"
};


document.getElementById("response").innerText = messages[mood];
updateChart();
}


function toggleMode() {
document.body.classList.toggle("dark");
}


const ctx = document.getElementById("moodChart").getContext("2d");
const chart = new Chart(ctx, {
type: "bar",
data: {
labels: Object.keys(moodData),
datasets: [{
data: Object.values(moodData),
backgroundColor: ["#facc15", "#60a5fa", "#f87171", "#34d399", "#a78bfa"]
}]
},
options: { plugins: { legend: { display: false } } }
});


function updateChart() {
chart.data.datasets[0].data = Object.values(moodData);
chart.update();
}


function generateReport() {
alert(`Weekly Report:\nHappy: ${moodData.happy}\nSad: ${moodData.sad}\nStressed: ${moodData.stressed}\nTired: ${moodData.tired}\nExcited: ${moodData.excited}`);
}