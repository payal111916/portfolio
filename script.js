console.log("Portfolio Loaded");

emailjs.init("m2xqmbC5kR8_dfYWu");

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_t0d537x",
    "template_4yr8vxk",
    this
  )
  .then(function () {
    alert("✅ Message Sent Successfully!");
  })
  .catch(function (error) {
    alert("❌ Failed to send message");
    console.log(error);
  });

  this.reset();
});