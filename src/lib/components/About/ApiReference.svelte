<script lang="ts">
  const endpointRows = [
    {
      id: 1,
      method: "GET",
      endpoint: "/api/cards",
      purpose: "Returns card data with optional filters.",
      parameters: "color, rarity, type, search",
    },
    {
      id: 2,
      method: "GET",
      endpoint: "/api/characters",
      purpose: "Returns playable character metadata.",
      parameters: "None",
    },
    {
      id: 3,
      method: "GET",
      endpoint: "/api/stats",
      purpose: "Returns top-level game dataset counters.",
      parameters: "None",
    },
  ];
</script>

<section aria-labelledby="api-ref-title" class="space-y-4">
  <h2 id="api-ref-title" class="text-2xl font-black tracking-wide uppercase">
    API Endpoint Reference
  </h2>

  <p class="text-text/85 text-sm leading-relaxed sm:text-base">
    Base URL: <span class="font-semibold">https://spire-codex.com/api</span>
  </p>

  <div class="border-secondary/35 overflow-x-auto rounded-2xl border">
    <table
      aria-label="API endpoint reference"
      class="min-w-full border-collapse text-left text-sm sm:text-base"
    >
      <caption class="sr-only">API endpoint reference</caption>
      <thead>
        <tr class="border-secondary/25 border-b">
          <th class="px-4 py-3 font-black uppercase">Method</th>
          <th class="px-4 py-3 font-black uppercase">Endpoint</th>
          <th class="px-4 py-3 font-black uppercase">Purpose</th>
          <th class="px-4 py-3 font-black uppercase">Parameters</th>
        </tr>
      </thead>
      <tbody>
        {#each endpointRows as row (row.id)}
          <tr class="border-secondary/20 border-b last:border-b-0">
            <td class="px-4 py-3 font-semibold">{row.method}</td>
            <td class="px-4 py-3 font-mono">{row.endpoint}</td>
            <td class="text-text/85 px-4 py-3">{row.purpose}</td>
            <td class="text-text/85 px-4 py-3">{row.parameters}</td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <p class="text-sm font-semibold sm:text-base">
    Rate limit notice: 60 req/min per IP
  </p>

  <p class="text-text/85 leading-relaxed">
    Data reflects Slay the Spire 2 game state as of the last API update. This
    site does not store or mirror the data.
  </p>
</section>
