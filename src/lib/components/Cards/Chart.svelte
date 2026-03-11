<script lang="ts">
  import { browser } from "$app/environment";
  import {
    ArcElement,
    BarController,
    BarElement,
    CategoryScale,
    Chart,
    DoughnutController,
    Legend,
    LinearScale,
    Tooltip,
  } from "chart.js";

  Chart.register(
    DoughnutController,
    ArcElement,
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
    Tooltip,
    Legend,
  );

  let {
    rarityBreakdown,
    characterBreakdown,
  }: {
    rarityBreakdown: Record<string, number>;
    characterBreakdown: Record<string, number>;
  } = $props();

  let rarityCanvas = $state<HTMLCanvasElement | null>(null);
  let characterCanvas = $state<HTMLCanvasElement | null>(null);

  const rarityLabels = ["COMMON", "UNCOMMON", "RARE", "SPECIAL"];
  const rarityColors = ["#6B7280", "#3B82F6", "#F59E0B", "#8B5CF6"];
  const baseCharacterLabels = [
    "IRONCLAD",
    "SILENT",
    "DEFECT",
    "NECROBINDER",
    "REGENT",
  ];

  $effect(() => {
    if (!browser || !rarityCanvas || !characterCanvas) {
      return;
    }

    const rarityCanvasEl = rarityCanvas;
    const characterCanvasEl = characterCanvas;

    Chart.defaults.color = "#FFFFFF";
    Chart.defaults.borderColor = "rgba(255, 255, 255, 0.16)";

    const rarityValues = rarityLabels.map(
      (label) => rarityBreakdown[label] ?? 0,
    );
    const extraCharacterLabels = Object.keys(characterBreakdown).filter(
      (label) => !baseCharacterLabels.includes(label),
    );
    const characterLabels = [...baseCharacterLabels, ...extraCharacterLabels];
    const characterValues = characterLabels.map(
      (label) => characterBreakdown[label] ?? 0,
    );

    const rarityChart = new Chart(rarityCanvasEl, {
      type: "doughnut",
      data: {
        labels: rarityLabels,
        datasets: [
          {
            label: "Cards",
            data: rarityValues,
            backgroundColor: rarityColors,
            borderWidth: 1,
            borderColor: "rgba(255, 255, 255, 0.12)",
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            onHover: () => {
              rarityCanvasEl.style.cursor = "pointer";
            },
            onLeave: () => {
              rarityCanvasEl.style.cursor = "default";
            },
          },
        },
      },
    });

    const characterChart = new Chart(characterCanvasEl, {
      type: "bar",
      data: {
        labels: characterLabels,
        datasets: [
          {
            label: "Cards",
            data: characterValues,
            backgroundColor: "#00D4FF",
            borderColor: "#00D4FF",
            borderWidth: 1,
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
          },
          y: {
            beginAtZero: true,
            ticks: {
              precision: 0,
            },
            grid: {
              color: "rgba(255, 255, 255, 0.16)",
            },
          },
        },
      },
    });

    return () => {
      rarityChart.destroy();
      characterChart.destroy();
    };
  });
</script>

<section aria-label="Card charts" class="mt-6 mb-6">
  <div class="grid gap-4 lg:grid-cols-2">
    <article class="border-secondary/35 bg-primary/70 rounded-xl border p-4">
      <h2 class="mb-3 text-sm font-bold tracking-wide uppercase">
        Rarity Breakdown
      </h2>
      <div class="chart-frame">
        <canvas bind:this={rarityCanvas} class="chart-canvas"></canvas>
      </div>
    </article>

    <article class="border-secondary/35 bg-primary/70 rounded-xl border p-4">
      <h2 class="mb-3 text-sm font-bold tracking-wide uppercase">
        Character Breakdown
      </h2>
      <div class="chart-frame">
        <canvas bind:this={characterCanvas} class="chart-canvas"></canvas>
      </div>
    </article>
  </div>
</section>
