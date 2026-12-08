const toast = document.getElementById("toast");
let toastTimer;
function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function updateUnreadCount(panel) {
  const count = panel.querySelectorAll(".notification-item.unread:not([hidden])").length;
  const badge = panel.closest(".demo").querySelector(".badge-count");
  badge.textContent = count;
  badge.hidden = count === 0;
}

function applyFilter(panel, filter) {
  panel.querySelectorAll(".tab").forEach(tab => {
    const active = tab.dataset.filter === filter;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  panel.querySelector(".tabs").dataset.active = filter;
  panel.querySelectorAll(".notification-item").forEach(item => {
    item.hidden = filter === "unread" && !item.classList.contains("unread");
  });
  updateUnreadCount(panel);
}

function closeMenus(panel) {
  panel.querySelectorAll(".item-menu-popover").forEach(menu => menu.remove());
}

function addMenu(item, panel, button) {
  closeMenus(panel);
  const menu = document.createElement("div");
  menu.className = "item-menu-popover";
  const readAction = document.createElement("button");
  readAction.textContent = item.classList.contains("unread") ? "Mark as read" : "Mark as unread";
  readAction.addEventListener("click", () => {
    item.classList.toggle("unread");
    closeMenus(panel);
    applyFilter(panel, panel.querySelector(".tabs").dataset.active || "all");
    notify(item.classList.contains("unread") ? "Notification marked unread." : "Notification marked as read.");
  });
  const removeAction = document.createElement("button");
  removeAction.textContent = "Remove notification";
  removeAction.addEventListener("click", () => {
    item.classList.add("is-hiding");
    closeMenus(panel);
    setTimeout(() => {
      item.remove();
      updateUnreadCount(panel);
      notify("Notification removed.");
    }, 180);
  });
  menu.append(readAction, removeAction);
  item.append(menu);
  button.setAttribute("aria-expanded", "true");
}

document.querySelectorAll(".demo").forEach(demo => {
  const panel = demo.querySelector(".notification-panel");
  panel.querySelector(".tabs").dataset.active = "all";

  panel.querySelectorAll(".tab").forEach(tab => {
    tab.addEventListener("click", () => {
      closeMenus(panel);
      applyFilter(panel, tab.dataset.filter);
    });
  });

  panel.querySelector(".mark-read").addEventListener("click", () => {
    panel.querySelectorAll(".notification-item.unread").forEach(item => item.classList.remove("unread"));
    applyFilter(panel, panel.querySelector(".tabs").dataset.active || "all");
    notify("All notifications marked as read.");
  });

  panel.querySelectorAll(".item-menu").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      const item = button.closest(".notification-item");
      const wasOpen = item.querySelector(".item-menu-popover");
      closeMenus(panel);
      if (!wasOpen) addMenu(item, panel, button);
    });
  });

  panel.querySelector(".see-all").addEventListener("click", () => {
    const list = panel.querySelector(".notification-list");
    const existing = list.querySelector('[data-id="older"]');
    if (existing) {
      existing.remove();
      notify("Showing recent notifications.");
    } else {
      const older = document.createElement("article");
      older.className = "notification-item is-entering";
      older.dataset.id = "older";
      older.innerHTML = '<div class="notice-icon">✓</div><div class="notice-content"><strong>You are all caught up</strong><p>No more notifications to show.</p><small>Just now</small></div><span class="unread-dot"></span>';
      list.append(older);
      notify("Showing all notifications.");
    }
  });

  demo.querySelector(".bell-button").addEventListener("click", () => {
    const firstUnread = panel.querySelector(".notification-item.unread");
    if (firstUnread) {
      firstUnread.scrollIntoView({ behavior: "smooth", block: "nearest" });
      firstUnread.classList.add("is-entering");
      notify("You have unread notifications.");
    } else {
      notify("You're all caught up!");
    }
  });

  updateUnreadCount(panel);
});

// Close open item menus when the user clicks elsewhere.
document.addEventListener("click", event => {
  document.querySelectorAll(".demo .notification-panel").forEach(panel => {
    if (!panel.contains(event.target)) closeMenus(panel);
  });
});
