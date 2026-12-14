// Run inside the shop fixture. No network access or credentials are required.
export function installQuoteFixture() {
  window.quote = (url, amount) => JSON.stringify({
    title: "Bestpreis",
    links: [{
      rel: ["self"],
      title: /^\d+\.\d{2}$/.test(amount) ? amount.replace(".", ",") + " €" : amount,
      href: "https://www.brickmerge.de/" + url.split("/").pop() + "_lego",
    }],
  })
}
