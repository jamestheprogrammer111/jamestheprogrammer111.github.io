
function validateForm() {
 event.preventDefault();   // Stop page reload
  let inquiryInput = document.forms["inquiryForm"]["opinion"].value;

  if (inquiryInput === "") {
    alert("You must put some text in the in message :)");
    return;
  }
  else {
    event.preventDefault();
    console.log("The user did not put blank text into the message");
    document.inquiryForm.submit();
  }

  console.log(inquiryInput);
}

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
});