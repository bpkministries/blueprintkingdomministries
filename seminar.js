// Set these values only after the seminar date and Zoom registration are confirmed.
// Use a public Zoom registration URL, never the host's private start/join URL.
const seminar = {
  date: "",
  registrationUrl: ""
};
const date = document.getElementById("seminar-date");
const link = document.getElementById("seminar-register");
const status = document.getElementById("seminar-status");
const interest = document.getElementById("seminar-interest");
if (seminar.date.trim() && seminar.registrationUrl.trim()) {
  try {
    const url = new URL(seminar.registrationUrl);
    if (url.protocol === "https:" && (url.hostname === "zoom.us" || url.hostname.endsWith(".zoom.us")) && /^\/meeting\/register\//.test(url.pathname)) {
      date.textContent = seminar.date;
      link.href = url.href;
      link.hidden = false;
      status.textContent = "Registration is open. Reserve your free spot and receive your personal access link by email.";
      interest.hidden = true;
    }
  } catch(e) { /* A missing or invalid registration URL leaves the page safely closed. */ }
}
