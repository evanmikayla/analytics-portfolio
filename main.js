// Fill in the year, set up email links, and show the resume link if resume.pdf exists.
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

// The address is put together here so it isn't sitting in the HTML for spam bots.
const email = ["evan.mikayla", "gmail.com"].join("@");
document.querySelectorAll(".email-link").forEach((a) => (a.href = "mailto:" + email));

const resumeLink = document.getElementById("resume-link");
if (resumeLink && location.protocol.startsWith("http")) {
  fetch("resume.pdf", { method: "HEAD" })
    .then((r) => { if (r.ok) resumeLink.hidden = false; })
    .catch(() => {});
}
