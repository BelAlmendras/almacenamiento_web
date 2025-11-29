async function fetchColorsList() {
  try {
    const response = await fetch("https://reqres.in/api/unknown", {
      headers: {
        "x-api-key": "reqres-free-v1"
      }
    });
    const data = await response.json()

    // guardar en localStorage
    localStorage.setItem("colors", JSON.stringify(data.data))

    // pintar colores
    data.data.forEach(item => addItem(item))

  } catch (error) {
    console.log(error)
  }
}

function loadColorsFromStorage() {
  const saved = localStorage.getItem("colors");

  // Evita errores típicos
  if (!saved || saved === "undefined" || saved === "null") {
    return;
  }

  let colors;

  try {
    colors = JSON.parse(saved);
  } catch (e) {
    console.log("Error al parsear JSON:", e);
    return;
  }

  colors.forEach(item => addItem(item));
}


const itemsContainer = document.querySelector("#list-items")

function addItem(item) {
  const colourCard = document.createElement("section")
  colourCard.className = "card w-75"
  itemsContainer.append(colourCard)

  const colourCardBody = document.createElement("article")
  colourCardBody.className = "card-body"
  colourCard.append(colourCardBody)

  const colourCardTitle = document.createElement("h5")
  colourCardTitle.className = "card-title"
  colourCardTitle.innerText = item.name
  colourCardBody.append(colourCardTitle)

  const colourCardText = document.createElement("p")
  colourCardText.className = "card-text"
  colourCardText.innerText = item.pantone_value
  colourCardBody.append(colourCardText)

  const colourCardColour = document.createElement("figure")
  colourCardColour.style = "background-color: " + item.color + ";"
  colourCardColour.innerText = item.color
  colourCardBody.append(colourCardColour)

  itemsContainer.append(document.createElement("br"))
}


// cargar primero el storage
loadColorsFromStorage()

// si está vacío, fetch
if (!localStorage.getItem("colors")) {
  fetchColorsList()
}
