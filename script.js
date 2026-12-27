function addRecommendation() {
  const recommendation = document.getElementById("new_recommendation");
  const recommenderName = document.getElementById("recommender_name");

  if (recommendation.value != null && recommendation.value.trim() !== "") {
    console.log("New recommendation added");

    // Affiche la pop-up de confirmation
    showPopup(true);

    // Crée la nouvelle carte de recommandation
    const element = document.createElement("div");
    element.setAttribute("class", "recommendation");

    const author =
      recommenderName && recommenderName.value.trim() !== ""
        ? `<strong>${recommenderName.value.trim()} :</strong> `
        : "";

    element.innerHTML =
      "<span>&#8220;</span>" +
      author +
      recommendation.value.trim() +
      "<span>&#8221;</span>";

    document.getElementById("all_recommendations").appendChild(element);

    // Réinitialise les champs
    recommendation.value = "";
    if (recommenderName) {
      recommenderName.value = "";
    }
  }
}

function showPopup(bool) {
  const popup = document.getElementById("popup");
  if (bool) {
    popup.style.visibility = "visible";
  } else {
    popup.style.visibility = "hidden";
  }
}