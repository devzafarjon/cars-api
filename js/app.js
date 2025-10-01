const elCardTemp = document.getElementById("cardTemp")
const elParent = document.getElementById("parent")
const elLoader = document.getElementById("loader")
const elError = document.getElementById("error")

function init() {
  elLoader.classList.remove("hidden")
  fetch("https://json-api.uz/api/project/fn43/cars")
    .then((res) => {
      return res.json()
    })
    .then((res) => {
      ui(res.data)
    })
    .catch(() => {
      elError.classList.remove("hidden")
    })
    .finally(() => {
      elLoader.classList.add("hidden")
    })
}

function ui(cars) {
  elParent.innerHTML = ""
  cars.forEach((car) => {
    const clone = elCardTemp.cloneNode(true).content
    const elTitle = clone.querySelector("h2")
    const elDescription = clone.querySelector(".description")
    const elTrim = clone.querySelector(".trim")
    const elGeneration = clone.querySelector(".generation")
    const elYear = clone.querySelector(".year")
    const elColorName = clone.querySelector(".colorName")
    const elCategory = clone.querySelector(".category")
    const elDoorCount = clone.querySelector(".doorCount")
    const elSeatCount = clone.querySelector(".seatCount")
    const elMaxSpeed = clone.querySelector(".maxSpeed")
    const elAcceleration = clone.querySelector(".acceleration")
    const elEngine = clone.querySelector(".engine")
    const elHorsepower = clone.querySelector(".horsepower")
    const elFuelType = clone.querySelector(".fuelType")
    const elFuelConsumption = clone.querySelector(".fuelConsumption")
    const elCountry = clone.querySelector(".country")

    elTitle.innerText = car.name
    elDescription.innerText = car.description
    elTrim.innerText = car.trim
    elGeneration.innerText = car.generation
    elYear.innerText = car.year
    elColorName.innerText = car.colorName
    elCategory.innerText = car.category
    elDoorCount.innerText = car.doorCount
    elSeatCount.innerText = car.seatCount
    elMaxSpeed.innerText = car.maxSpeed
    elAcceleration.innerText = car.acceleration
    elEngine.innerText = car.engine
    elHorsepower.innerText = car.horsepower
    elFuelType.innerText = car.fuelType
    elFuelConsumption.innerText = car.fuelConsumption.combined
    elCountry.innerText = car.country

    elParent.appendChild(clone)
  })
}

init()
