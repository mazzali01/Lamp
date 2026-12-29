import { auth } from "../firebase/config.js";
import { getResults } from "./results.js";

const welcome = document.getElementById("welcome");
const advances = document.getElementById("advances");
const hits = document.getElementById("hits");
const qntTopic = document.getElementById("qnt-topic");
const hitsPercent = document.getElementById("hitsPercent");

function getChartTheme() {
    const dark = (document.documentElement.dataset.theme || "dark") === "dark";
    return {
        text: dark ? "#c2dad4" : "#44526a",
        grid: dark ? "rgba(194, 218, 212, 0.12)" : "rgba(13, 15, 54, 0.08)",
        track: dark ? "rgba(255, 255, 255, 0.12)" : "rgba(13, 15, 54, 0.10)",
        tooltip: dark ? "rgba(20, 36, 62, 0.96)" : "rgba(255, 255, 255, 0.96)",
        tooltipText: dark ? "#f3faf8" : "#0d0f36"
    };
}

if (typeof Chart === "undefined") {
    console.error("[Chart Error] Chart.js não carregou. Verifique o CDN em dashboard.html.");
} else {
    Chart.defaults.font.family = '"Urbanist", system-ui, sans-serif';
    Chart.defaults.color = getChartTheme().text;
}

let hitsChart;
let advancesChart;
let qntTopicChart;

function applyChartTheme() {
    if (typeof Chart === "undefined") return;

    const palette = getChartTheme();
    Chart.defaults.color = palette.text;

    [hitsChart, advancesChart, qntTopicChart].forEach((chart) => {
        if (!chart) return;
        chart.options.plugins.tooltip.backgroundColor = palette.tooltip;
        chart.options.plugins.tooltip.titleColor = palette.tooltipText;
        chart.options.plugins.tooltip.bodyColor = palette.tooltipText;
    });

    if (hitsChart) {
        hitsChart.data.datasets[0].backgroundColor = ["#35c594", palette.track];
    }
    if (advancesChart) {
        advancesChart.options.scales.x.ticks = { color: palette.text };
        advancesChart.options.scales.y.ticks = { color: palette.text, precision: 0, stepSize: 1 };
        advancesChart.options.scales.y.grid.color = palette.grid;
    }
    if (qntTopicChart) {
        qntTopicChart.options.scales.x.ticks = { color: palette.text };
        qntTopicChart.options.scales.y.ticks = { color: palette.text, precision: 0, stepSize: 1 };
        qntTopicChart.options.scales.y.grid.color = palette.grid;
    }

    [hitsChart, advancesChart, qntTopicChart].forEach((chart) => chart?.update());
}

window.addEventListener("lamp-theme-change", applyChartTheme);

auth.onAuthStateChanged(async (user) => {
    if (!user) return;
    if (typeof Chart === "undefined") return;

    welcome.innerHTML = `Bem vindo de volta ao Lamp, ${user.displayName || "Estudante"}!`;

    try {
        const results = await getResults(user);
        const palette = getChartTheme();
        const total = results.tasks;
        const acertos = results.acertos;
        const erros = Math.max(0, total - acertos);
        const semDados = acertos === 0 && erros === 0;
        const hitsData = semDados ? [0, 1] : [acertos, erros];

        if (hitsPercent) {
            hitsPercent.textContent = `${total > 0 ? Math.round((acertos / total) * 100) : 0}%`;
        }

        const semanaAtual = results.weekProgress.semanaA;
        const semanaPassada = results.weekProgress.semanaP;
        const semanaRetrasada = results.weekProgress.semanaR;

        const melhores = results.melhores;
        const labels = melhores.map((item) => item[0]);
        const data = melhores.map((item) => item[1]);

        for (let i = 0; i < labels.length; i++) {
            switch (labels[i]) {
                case "add": labels[i] = "Adição"; break;
                case "sub": labels[i] = "Subtração"; break;
                case "mult": labels[i] = "Multiplicação"; break;
                case "div": labels[i] = "Divisão"; break;
                case "pot": labels[i] = "Potenciação"; break;
                case "raiz": labels[i] = "Raiz Quadrada"; break;
                case "porc": labels[i] = "Porcentagem"; break;
                case "frac": labels[i] = "Operações com Fração"; break;
                case "cart": labels[i] = "Plano Cartesiano"; break;
            }
        }

        if (hitsChart) hitsChart.destroy();
        if (advancesChart) advancesChart.destroy();
        if (qntTopicChart) qntTopicChart.destroy();

        try {
            hitsChart = new Chart(hits, {
            type: "doughnut",
            data: {
                labels: ["Acertos", "Erros"],
                datasets: [{
                    data: hitsData,
                    backgroundColor: ["#35c594", palette.track],
                    borderWidth: 0,
                    borderRadius: 10,
                    spacing: 4,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "74%",
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: palette.tooltip,
                        titleColor: palette.tooltipText,
                        bodyColor: palette.tooltipText,
                        callbacks: {
                            label: (context) => semDados ? "Sem dados ainda" : `${context.label}: ${context.raw}`
                        },
                        cornerRadius: 10,
                        padding: 12
                    }
                }
            }
            });
        } catch (error) {
            console.error("[Chart Error] Doughnut:", error);
        }

        try {
            advancesChart = new Chart(advances, {
            type: "line",
            data: {
                labels: ["Semana Retrasada", "Semana Passada", "Esta Semana"],
                datasets: [{
                    label: "Atividades Realizadas",
                    data: [semanaRetrasada, semanaPassada, semanaAtual],
                    tension: 0.42,
                    borderColor: "#2dd4bf",
                    borderWidth: 3,
                    fill: true,
                    pointBackgroundColor: "#ffffff",
                    pointBorderColor: "#2dd4bf",
                    pointBorderWidth: 3,
                    pointRadius: 5,
                    pointHoverRadius: 7,
                    backgroundColor: (context) => {
                        const chart = context.chart;
                        const { ctx, chartArea } = chart;
                        if (!chartArea) return "rgba(53, 197, 148, 0.36)";
                        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                        gradient.addColorStop(0, "rgba(53, 197, 148, 0.36)");
                        gradient.addColorStop(1, "rgba(53, 197, 148, 0.01)");
                        return gradient;
                    }
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        border: { display: false },
                        grid: { display: false },
                        ticks: { color: palette.text }
                    },
                    y: {
                        beginAtZero: true,
                        border: { display: false },
                        ticks: { color: palette.text, precision: 0, stepSize: 1 },
                        grid: { color: palette.grid, drawBorder: false }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: palette.tooltip,
                        titleColor: palette.tooltipText,
                        bodyColor: palette.tooltipText,
                        cornerRadius: 10,
                        padding: 12
                    }
                }
            }
            });
        } catch (error) {
            console.error("[Chart Error] Progresso semanal:", error);
        }

        const barGradients = [
            ["#35c594", "#2dd4bf"],
            ["#2dd4bf", "#60a5fa"],
            ["#60a5fa", "#fbbf24"],
            ["#fbbf24", "#35c594"]
        ];

        try {
            qntTopicChart = new Chart(qntTopic, {
            type: "bar",
            data: {
                labels,
                datasets: [{
                    label: "Total de Atividades Realizadas",
                    data,
                    borderWidth: 0,
                    borderRadius: { topLeft: 12, topRight: 12 },
                    borderSkipped: "bottom",
                    maxBarThickness: 64,
                    backgroundColor: (context) => {
                        const chart = context.chart;
                        const { ctx, chartArea } = chart;
                        if (!chartArea) return barGradients[0][0];
                        const pair = barGradients[context.dataIndex % barGradients.length];
                        const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
                        gradient.addColorStop(0, pair[0]);
                        gradient.addColorStop(1, pair[1]);
                        return gradient;
                    }
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        border: { display: false },
                        grid: { display: false },
                        ticks: { color: palette.text }
                    },
                    y: {
                        beginAtZero: true,
                        border: { display: false },
                        ticks: { color: palette.text, precision: 0, stepSize: 1 },
                        grid: { color: palette.grid, drawBorder: false }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: palette.tooltip,
                        titleColor: palette.tooltipText,
                        bodyColor: palette.tooltipText,
                        cornerRadius: 10,
                        padding: 12
                    }
                }
            }
            });
        } catch (error) {
            console.error("[Chart Error] Melhores tópicos:", error);
        }
    } catch (error) {
        console.error("[Dashboard Data Error]", error);
    }
});
