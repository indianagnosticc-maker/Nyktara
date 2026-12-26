(function () {
  var box = document.getElementById("messagesContainer");
  if (!box) return;
  var atBottom = true;

  function syncBottom() {
    atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 8;
  }

  box.addEventListener("scroll", syncBottom, { passive: true });
  box.addEventListener("load", function (e) {
    var img = e.target;
    if (!img || img.tagName !== "IMG" || !img.classList.contains("msg-photo")) return;
    if (!atBottom) return;
    var prev = box.style.scrollBehavior;
    box.style.scrollBehavior = "auto";
    box.scrollTop = box.scrollHeight;
    box.style.scrollBehavior = prev;
    window.__nySyncScrollState?.();
    window.__nyChatJump?.remember?.();
  }, true);
})();
