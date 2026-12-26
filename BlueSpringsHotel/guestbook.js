// Guest book scripts: validate entries and copy a selected example review into the form.
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("guestbook-form");
  const message = document.getElementById("form-message");
  const fields = ["first-name", "family-name", "country-city", "comment"];

  form.addEventListener("submit", function (event) {
    message.textContent = "";
    let valid = true;
    fields.forEach(function (id) {
      const field = document.getElementById(id);
      field.setCustomValidity("");
      if (!field.value.trim()) {
        field.setCustomValidity("Please complete this field.");
        valid = false;
      } else if (field.value.includes("<")) {
        field.setCustomValidity('The < character is not allowed.');
        valid = false;
      }
    });
    if (!valid || !form.checkValidity()) {
      event.preventDefault();
      message.textContent = "Please complete every field and do not enter the < character.";
      form.reportValidity();
    } else {
      // The supplied actionpage.php receives the completed POST request when run through USBWebserver.
      message.textContent = "Your review is being submitted.";
    }
  });

  function populate(row) {
    document.getElementById("first-name").value = row.dataset.first;
    document.getElementById("family-name").value = row.dataset.family;
    document.getElementById("country-city").value = row.dataset.location;
    document.getElementById("comment").value = row.dataset.comment;
    message.textContent = "Example review copied into the form. You can edit it now.";
    document.getElementById("first-name").focus();
  }
  document.querySelectorAll("#guest-table tbody tr").forEach(function (row) {
    row.addEventListener("click", function () { populate(row); });
    row.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        populate(row);
      }
    });
  });
});
