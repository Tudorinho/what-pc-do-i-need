import type { Source } from "./types";

const page = (title: string, url: string): Source => ({ title, url, read: "2026-12-23" });

const hwcooling = (width: number) =>
  `https://www.hwcooling.net/wp-content/uploads/2025/12/sapphire-pulse-amd-radeon-rx-9070-16gb-11349-02-20g-test-recenze-review-cp-ultra-scalingoff-${width}-v1.html`;

export const sources = {
  cyberpunk1080: page("HWCooling: Cyberpunk 2077 at 1080p", hwcooling(1920)),
  cyberpunk1440: page("HWCooling: Cyberpunk 2077 at 1440p", hwcooling(2560)),
  cyberpunk4k: page("HWCooling: Cyberpunk 2077 at 4K", hwcooling(3840)),
  gigazine: page(
    "Gigazine: Ryzen 8000G reviews compared",
    "https://gigazine.net/gsc_news/en/20240130-amd-ryzen-8000g/",
  ),
  wccftechCpu: page(
    "Wccftech: processors compared in games",
    "https://wccftech.com/review/amd-ryzen-7-7700x3d-4-5-ghz-3d-v-cache-cpu-review-the-budget-x3d-champ-for-am5/4/",
  ),
  wccftechApu: page(
    "Wccftech: Ryzen 8600G and 8700G review",
    "https://wccftech.com/review/amd-ryzen-7-8700g-ryzen-5-8600g-apu-review/5/",
  ),
  geekawhat9950x3d: page("GeekaWhat: Ryzen 9 9950X3D review", "https://geekawhat.com/amd-ryzen-9-9950x3d-review/"),
  geekawhatCpus: page("GeekaWhat: processors for the RTX 5070", "https://geekawhat.com/best-cpus-for-the-rtx-5070/"),
  geekawhatCompare: page("GeekaWhat: graphics card comparison tool", "https://geekawhat.com/gpu-compare/"),
  geekawhat9060xt: page(
    "GeekaWhat: Radeon RX 9060 XT review",
    "https://geekawhat.com/gigabyte-rx-9060-xt-gaming-oc-16gb-review/",
  ),
  geekawhat9070: page("GeekaWhat: Radeon RX 9070 review", "https://geekawhat.com/amd-radeon-rx-9070-review/"),
  geekawhat9070xt: page("GeekaWhat: Radeon RX 9070 XT review", "https://geekawhat.com/amd-radeon-rx-9070-xt-review/"),
  geekawhat5070ti: page(
    "GeekaWhat: GeForce RTX 5070 Ti review",
    "https://geekawhat.com/msi-rtx-5070-ti-gaming-trio-oc-review/",
  ),
  geekawhat5080: page("GeekaWhat: GeForce RTX 5080 review", "https://geekawhat.com/nvidia-geforce-rtx-5080-review/"),
  pcguide5060ti: page("PC Guide: GeForce RTX 5060 Ti review", "https://www.pcguide.com/gpu/review/rtx-5060-ti/"),
  pcguide9070xt: page(
    "PC Guide: Radeon RX 9070 XT review",
    "https://www.pcguide.com/gpu/review/asus-prime-rx-9070-xt-oc/",
  ),
  pcguide5080: page("PC Guide: GeForce RTX 5080 review", "https://www.pcguide.com/gpu/review/nvidia-rtx-5080-fe/"),
  pcguide9800x3d: page(
    "PC Guide: Ryzen 7 9800X3D in Counter-Strike 2",
    "https://www.pcguide.com/news/amds-9800x3d-actually-gave-us-60-bonus-fps-in-counter-strike-2-with-pbo-and-game-mode-enabled/",
  ),
  computerbaseCs2: page(
    "ComputerBase: Counter-Strike 2 benchmarks",
    "https://www.computerbase.de/artikel/gaming/counter-strike-2-benchmark-test.87904/",
  ),
  computerbaseFortnite: page(
    "ComputerBase: Fortnite benchmarks",
    "https://www.computerbase.de/artikel/gaming/fortnite-benchmark-test.87822/",
  ),
  steamApex: page("Steam: Apex Legends requirements", "https://store.steampowered.com/app/1172470/Apex_Legends/"),
  nemez: page(
    "Nemez: Minecraft on recent processors",
    "https://nemez.net/posts/20241117-quick-minecraft-zen5-arrowlake-w11-24h2-testing/",
  ),
  lightroom: page(
    "Adobe: Lightroom Classic requirements",
    "https://helpx.adobe.com/ro/lightroom-classic/desktop/introduction-to-lightroom-classic/system-requirements.html",
  ),
  flStudio: page("Image-Line: FL Studio requirements", "https://www.image-line.com/fl-studio/download"),
  resolve: page(
    "Blackmagic Design: DaVinci Resolve 20 requirements",
    "https://www.blackmagicdesign.com/us/support/content/readme/03b73b4e07884309948b326912184f86",
  ),
  blender: page(
    "MyArchitectAI: Blender’s official requirements explained",
    "https://www.myarchitectai.com/blog/blender-system-requirements",
  ),
  minecraftWiki: page(
    "Minecraft Wiki: hardware requirements",
    "https://minecraft.wiki/w/Java_Edition_hardware_requirements",
  ),
  goodAtheist: page("The Good Atheist: PCs for Minecraft", "https://thegoodatheist.net/best-pcs-for-minecraft/"),
  noobfeed9060xt: page(
    "NoobFeed: Red Dead Redemption 2 on the RX 9060 XT",
    "https://www.noobfeed.com/hardware/amd-radeon-rx-9060-xt-red-dead-redemption-2-performance-optimisation",
  ),
  noobfeed9070: page(
    "NoobFeed: Red Dead Redemption 2 on the RX 9070",
    "https://www.noobfeed.com/hardware/radeon-rx9070-rdr2-performance-1080p-1440p-4k",
  ),
  noobfeed5080: page(
    "NoobFeed: Red Dead Redemption 2 on the RTX 5080",
    "https://www.noobfeed.com/hardware/geforce-rtx5080-performance-red-dead-redemption2",
  ),
  ichip5060: page(
    "iChip: RTX 5060 and RTX 3070 in ten games",
    "https://ichip.ru/novosti/kakaya-videokarta-luchshe-dlya-1440p-geforce-rtx-5060-protiv-rtx-3070-v-10-igrah-915862",
  ),
  ichip7700: page(
    "iChip: a Ryzen 7 7700 PC in fifteen games",
    "https://ichip.ru/novosti/igrovoj-pk-s-ryzen-7-7700-i-geforce-rtx-5070-protestirovali-v-15-igrah-v-1440p-931902",
  ),
} satisfies Record<string, Source>;
