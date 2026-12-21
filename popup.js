const form = document.getElementById("settings");
const domainInput = document.getElementById("domain");
const statusText = document.getElementById("status");

async function save(domain) {
  try {
    await saveDomain(domain);
    domainInput.value = domain;
    statusText.textContent = `Saved. Links will use ${domain}.`;
  } catch (error) {
    console.error("Unable to save domain", error);
    statusText.textContent = "Couldn't save. Please try again.";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const domain = parseDomain(domainInput.value);
  if (domain) {
    save(domain);
  } else {
    statusText.textContent = "Enter a domain, like fixvx.com.";
  }
});

document
  .getElementById("reset")
  .addEventListener("click", () => save(DEFAULT_DOMAIN));

getDomain().then((domain) => {
  domainInput.value = domain;
});
