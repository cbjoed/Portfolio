const routeGame = document.querySelector("[data-route-game]");

if (routeGame) {
  const nodes = [...routeGame.querySelectorAll("[data-route-step]")];
  const wires = [...routeGame.querySelectorAll(".route-wire")];
  const counter = routeGame.querySelector("[data-route-counter]");
  const status = routeGame.querySelector("[data-route-status]");
  const resetButton = routeGame.querySelector("[data-route-reset]");
  const reward = routeGame.querySelector("[data-route-reward]");
  let connectedNodes = 0;

  function renderRoute() {
    counter.textContent = `${connectedNodes} / ${nodes.length} NODES`;
    nodes.forEach((node, index) => {
      const isConnected = index < connectedNodes;
      node.classList.toggle("is-complete", isConnected);
      node.classList.toggle("is-next", index === connectedNodes && connectedNodes < nodes.length);
      node.setAttribute("aria-pressed", String(isConnected));
    });
    wires.forEach((wire, index) => {
      wire.classList.toggle("is-live", index < connectedNodes - 1);
    });
    const isComplete = connectedNodes === nodes.length;
    routeGame.classList.toggle("is-complete", isComplete);
    reward.hidden = !isComplete;
    if (isComplete) {
      status.textContent = "Route stable. Request delivered through the API platform.";
    }
  }

  nodes.forEach((node, index) => {
    node.addEventListener("click", () => {
      if (index !== connectedNodes) {
        status.classList.add("is-error");
        status.textContent = index < connectedNodes
          ? "Node already connected. Continue along the route."
          : `Start at node ${String(connectedNodes + 1).padStart(2, "0")}: ${nodes[connectedNodes].querySelector("strong").textContent}.`;
        return;
      }

      status.classList.remove("is-error");
      connectedNodes += 1;
      status.textContent = connectedNodes === nodes.length
        ? "Route stable. Request delivered through the API platform."
        : `Node connected. Next: ${nodes[connectedNodes].querySelector("strong").textContent}.`;
      renderRoute();
    });
  });

  resetButton.addEventListener("click", () => {
    connectedNodes = 0;
    status.classList.remove("is-error");
    status.textContent = "Route reset. Start at the client app.";
    renderRoute();
    nodes[0].focus();
  });

  renderRoute();
}