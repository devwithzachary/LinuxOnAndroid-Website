/**
 * Linux on Android - Client-side Interactive Logic
 * Domain: https://linuxonandroid.com/
 */

document.addEventListener('DOMContentLoaded', () => {
  // Light / Dark Theme Toggle
  const themeToggle = document.getElementById('theme-toggle');

  function getResolvedTheme() {
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'light' || explicit === 'dark') {
      return explicit;
    }
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  }

  function syncThemeButton() {
    if (!themeToggle) return;
    const isLight = getResolvedTheme() === 'light';
    themeToggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  }

  syncThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = getResolvedTheme() === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', nextTheme);
      try {
        localStorage.setItem('loa-theme', nextTheme);
      } catch (e) {}
      syncThemeButton();
    });
  }

  // Mobile Navigation Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('show');
      mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.addEventListener('click', (e) => {
    if (navLinks && navLinks.classList.contains('show')) {
      if (!navLinks.contains(e.target) && mobileToggle && !mobileToggle.contains(e.target)) {
        navLinks.classList.remove('show');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Interactive Software Stack Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const stackPanels = document.querySelectorAll('.stack-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetStack = btn.getAttribute('data-stack');

      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      stackPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.id === `stack-${targetStack}`);
      });
    });
  });

  // Smooth scroll offset handling for sticky header
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        if (navLinks && navLinks.classList.contains('show')) {
          navLinks.classList.remove('show');
          if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // ==========================================================================
  // Interactive Screenshots Showcase (8 Real App Screenshots)
  // ==========================================================================
  const checkIconSvg =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  const showcaseScreens = [
    {
      id: 'dashboard',
      badge: 'CONTAINER MANAGEMENT',
      title: 'Multi-Container Dashboard',
      image: 'assets/phoneScreenshots/1_dashboard.png',
      alt: 'Linux on Android Multi-Container Dashboard',
      desc: 'Manage multiple isolated Linux environments on a single Android device. Start, monitor, or launch terminal and desktop sessions per container with live RAM, disk, and process counts.',
      highlights: [
        'Run multiple distributions side-by-side (e.g. Fedora + Debian)',
        'Live status pills and resource chips for RAM, disk, and process count',
        'Direct Terminal and Desktop action buttons on active containers',
        'Real-time host RAM and storage dials across all containers'
      ]
    },
    {
      id: 'terminal',
      badge: 'CONCURRENT SESSIONS',
      title: 'Multi-Tab Terminal Emulator',
      image: 'assets/phoneScreenshots/2_terminal.png',
      alt: 'Linux on Android Multi-Tab Terminal Emulator',
      desc: 'Built-in VT100/XTerm terminal emulator supporting multiple simultaneous POSIX PTY shell sessions. Switch between active tabs and containers with a single tap.',
      highlights: [
        'Concurrent tabs for background services and interactive shells',
        '7-column pinned hotkey bar (ESC, TAB, CTRL, ALT, PASTE, arrows)',
        'Custom hotkey editor and session termination safety prompt',
        'Full 256-color ANSI support for tools like htop, neovim, and fastfetch'
      ]
    },
    {
      id: 'desktop',
      badge: 'GRAPHICAL DESKTOP',
      title: 'Integrated XFCE4 Desktop Viewer',
      image: 'assets/phoneScreenshots/3_desktop.png',
      alt: 'Linux on Android Integrated XFCE4 Desktop Session',
      desc: 'Run a full XFCE4 graphical desktop inside the app with touch trackpad navigation, keyboard toggle, and quick modifier keys, or connect over TigerVNC and noVNC.',
      highlights: [
        'Windowed XFCE4 desktop with Thunar file manager and settings',
        'Built-in trackpad pointer mode and modifier bar (ESC, CTRL, ALT, SUPER)',
        'Supports TigerVNC (:5901) and browser-based noVNC (:6080)',
        'Clipboard integration and resolution scaling for phones and tablets'
      ]
    },
    {
      id: 'software',
      badge: 'SOFTWARE HUB',
      title: 'One-Tap Software Catalog',
      image: 'assets/phoneScreenshots/4_software_hub.png',
      alt: 'Linux on Android Software Hub Package Catalog',
      desc: 'Search, filter, install, launch, and remove over 33 pre-configured desktop environments, developer runtimes, and server daemons per container.',
      highlights: [
        'Filter across All, Installed, Available, and category tabs',
        'One-tap start/stop controls and live installation logs',
        'Includes XFCE4, VS Code Server, udocker, Python, Node.js, and NGINX',
        'Add custom distribution packages directly from the catalog header'
      ]
    },
    {
      id: 'overview',
      badge: 'CONTAINER TELEMETRY',
      title: 'Container Overview & Services',
      image: 'assets/phoneScreenshots/5_container_overview.png',
      alt: 'Linux on Android Container Overview and Resource Dials',
      desc: 'Inspect per-container RAM, disk consumption, and active processes alongside live host gauges and one-tap launchers for VNC Desktop and NGINX.',
      highlights: [
        'Real-time RAM and storage dials with exact free space reporting',
        'Direct Open Terminal button and container lifecycle controls',
        'Per-service status rows with port indicators (:5901, :80)',
        'Quick navigation between Overview, Software, and Container Settings'
      ]
    },
    {
      id: 'distros',
      badge: 'DISTRO WIZARD',
      title: '7 Official Linux Distributions',
      image: 'assets/phoneScreenshots/6_distro_wizard.png',
      alt: 'Linux on Android Distro Setup Wizard',
      desc: 'Four-step container wizard displaying download size and disk footprint upfront for Ubuntu, Debian, Fedora, Alpine, Arch Linux ARM, Kali, and Void.',
      highlights: [
        'Transparent download size and disk usage chips before downloading',
        'Automatic CPU architecture detection (aarch64, armv7, x86_64)',
        'SHA256 rootfs checksum verification and fast mirror selection',
        'Configurable container name, user credentials, and storage mounts'
      ]
    },
    {
      id: 'settings',
      badge: 'APPEARANCE & TERMINAL',
      title: 'Classic Palette & Terminal Themes',
      image: 'assets/phoneScreenshots/7_settings_themes.png',
      alt: 'Linux on Android Settings and Terminal Themes',
      desc: 'Customize app appearance (System, Light, Dark), Material You dynamic color, and terminal color schemes including LinuxOnAndroid Classic, Dracula, and Solarized.',
      highlights: [
        'LinuxOnAndroid Classic Material 3 palette with Light and Dark modes',
        'Optional Android Dynamic Color toggle',
        'Live terminal preview when switching palettes and font sizes',
        'Per-pixel font scaling and keyboard behavior preferences'
      ]
    },
    {
      id: 'onboarding',
      badge: 'USER-SPACE PROOT',
      title: 'Rootless Onboarding',
      image: 'assets/phoneScreenshots/8_welcome_onboarding.png',
      alt: 'Linux on Android Rootless Onboarding Screen',
      desc: 'Runs entirely in Android user-space via PRoot ptrace syscall interception without root permissions, bootloader unlocking, or partition modifications.',
      highlights: [
        'Zero root required and no changes to Android system partitions',
        'Isolated rootfs directories inside the app private sandbox',
        'Guided 4-step wizard from fresh install to first shell prompt',
        'Optional /sdcard and external SD card storage binding'
      ]
    }
  ];

  let currentShowcaseIndex = 0;
  const showcaseImg = document.getElementById('showcase-img');
  const showcaseBadge = document.getElementById('showcase-badge');
  const showcaseTitle = document.getElementById('showcase-title');
  const showcaseDesc = document.getElementById('showcase-desc');
  const showcaseHighlights = document.getElementById('showcase-highlights');
  const showcaseCounter = document.getElementById('showcase-counter');
  const showcaseTabs = document.querySelectorAll('.showcase-tab');
  const showcaseThumbs = document.querySelectorAll('.showcase-thumbs .thumb-btn');
  const btnPrev = document.getElementById('ctrl-prev');
  const btnNext = document.getElementById('ctrl-next');

  showcaseScreens.forEach((screen) => {
    const img = new Image();
    img.src = screen.image;
  });

  function updateShowcase(index) {
    if (index < 0) index = showcaseScreens.length - 1;
    if (index >= showcaseScreens.length) index = 0;
    currentShowcaseIndex = index;

    const data = showcaseScreens[index];

    if (showcaseImg) {
      showcaseImg.classList.add('fade-out');
      setTimeout(() => {
        showcaseImg.src = data.image;
        showcaseImg.alt = data.alt;
        showcaseImg.classList.remove('fade-out');
      }, 120);
    }

    if (showcaseBadge) showcaseBadge.textContent = data.badge;
    if (showcaseTitle) showcaseTitle.textContent = data.title;
    if (showcaseDesc) showcaseDesc.textContent = data.desc;

    if (showcaseHighlights) {
      showcaseHighlights.innerHTML = data.highlights
        .map(
          (hl) =>
            `<div class="segmented-row highlight-item"><span class="highlight-icon" aria-hidden="true">${checkIconSvg}</span><span class="highlight-text">${hl}</span></div>`
        )
        .join('');
    }

    if (showcaseCounter) {
      showcaseCounter.textContent = `${index + 1} of ${showcaseScreens.length}`;
    }

    showcaseTabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === index);
      tab.setAttribute('aria-selected', i === index ? 'true' : 'false');
    });

    showcaseThumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });
  }

  showcaseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.getAttribute('data-index'), 10);
      updateShowcase(idx);
    });
  });

  showcaseThumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const idx = parseInt(thumb.getAttribute('data-index'), 10);
      updateShowcase(idx);
    });
  });

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      updateShowcase(currentShowcaseIndex - 1);
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      updateShowcase(currentShowcaseIndex + 1);
    });
  }

  document.addEventListener('keydown', (e) => {
    const showcaseSection = document.getElementById('showcase');
    if (!showcaseSection) return;

    const rect = showcaseSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight && rect.bottom > 0;
    if (!inView) return;

    if (e.key === 'ArrowLeft') {
      updateShowcase(currentShowcaseIndex - 1);
    } else if (e.key === 'ArrowRight') {
      updateShowcase(currentShowcaseIndex + 1);
    }
  });
});
