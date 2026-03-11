<script lang="ts">
  import { resolve } from "$app/paths";
  import { navigating, page } from "$app/state";
  import type { NavUrl } from "$lib/types";
  import { NAV_ITEMS } from "$lib/types";

  let isMenuOpen = $state(false);
  let activePathname = $derived(
    navigating.to?.url.pathname ?? page.url.pathname,
  );

  $effect(() => {
    if (activePathname) {
      isMenuOpen = false;
    }
  });

  function isActive(url: NavUrl): boolean {
    if (url === "/") {
      return activePathname === "/";
    }

    return activePathname.startsWith(url);
  }

  function desktopLinkClass(url: NavUrl): string {
    return `rounded-lg bg-primary px-3 py-2 text-sm font-medium transition-colors ${
      isActive(url)
        ? "bg-secondary text-primary"
        : "text-text hover:bg-secondary/15 hover:text-text"
    }`;
  }

  function mobileLinkClass(url: NavUrl): string {
    return `block rounded-lg bg-primary px-3 py-2 text-center text-sm font-medium transition-colors ${
      isActive(url)
        ? "bg-secondary text-primary"
        : "text-text hover:bg-secondary/15 hover:text-text"
    }`;
  }

  function toggleMenu(): void {
    isMenuOpen = !isMenuOpen;
  }
</script>

<header
  class="border-secondary/25 bg-primary text-text sticky top-0 z-40 border-b backdrop-blur"
>
  <nav
    aria-label="Main navigation"
    class="2xl:max-w-8xl mx-auto w-full max-w-7xl px-4 sm:px-6 md:py-1.5 lg:px-8"
  >
    <div class="flex items-center gap-3 py-3">
      <a class="inline-flex items-center gap-3" href={resolve("/")}>
        <span
          class="text-secondary text-xl font-black tracking-wide uppercase md:text-2xl"
          >STS2 Explorer</span
        >
      </a>

      <button
        aria-controls="mobile-primary-nav"
        aria-expanded={isMenuOpen}
        class="text-text hover:bg-secondary/15 ml-auto inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors md:hidden"
        onclick={toggleMenu}
        type="button"
      >
        <span class="sr-only"
          >{isMenuOpen ? "Close navigation menu" : "Open navigation menu"}</span
        >
        {#if isMenuOpen}
          <svg
            aria-hidden="true"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M6 6L18 18M18 6L6 18"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            ></path>
          </svg>
        {:else}
          <svg
            aria-hidden="true"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              d="M4 7H20M4 12H20M4 17H20"
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
            ></path>
          </svg>
        {/if}
      </button>

      <ul class="ml-auto hidden items-center gap-5 md:flex">
        {#each NAV_ITEMS as item (item.id)}
          <li>
            <a
              aria-current={isActive(item.url) ? "page" : undefined}
              class={desktopLinkClass(item.url)}
              href={resolve(item.url)}
            >
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
    </div>

    {#if isMenuOpen}
      <ul
        class="bg-primary mb-3 grid gap-2.5 rounded-xl p-2 md:hidden"
        id="mobile-primary-nav"
      >
        {#each NAV_ITEMS as item (item.id)}
          <li>
            <a
              aria-current={isActive(item.url) ? "page" : undefined}
              class={mobileLinkClass(item.url)}
              href={resolve(item.url)}
            >
              {item.label}
            </a>
          </li>
        {/each}
      </ul>
    {/if}
  </nav>
</header>
