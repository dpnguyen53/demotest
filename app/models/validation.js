function getId(id) {
  return document.getElementById(id);
}

class Validation {
  checkEmpty(value, divId, mess) {
    if (value === "") {
      getId(divId).innerHTML = mess;
      getId(divId).style.display = "block";
      return false;
    }
    getId(divId).innerHTML = "";
    getId(divId).style.display = "none";
    return true;
  }
}

export default Validation;
