fetch('config.json', { cache: "no-store" })
  .then(res => res.json())
  .then(cfg => {
    if (cfg.maintenance) {
      window.location.href = "maintenance.html";
    } else if (cfg.frontpage) {
      window.location.href = "frontpage.html";
    } else {
      window.location.href = "home.html";
    }
  })
  .catch(() => window.location.href = "maintenance.html"); // fail-safe
