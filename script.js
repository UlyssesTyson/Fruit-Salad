const fruitForm = document.querySelector('#inputSection form')
const fruitList = document.querySelector('#fruitSection ul')
const fruitNutrition = document.querySelector('#nutritionSection p')
const fruitImageList = document.querySelector('#imageSection ul')


apiKey = '54809876-39f678e3af1c4edd6cbca8f25'
fruitForm.addEventListener('submit', extractFruit)

function extractFruit(e) {
    e.preventDefault()
    fetchFruit(e.target.fruitInput.value)
    e.target.fruitInput.value = ''
}

let cal = 0

async function addFruit(fruit) {
    const li = document.createElement('li')
    const img = document.createElement('img')
    const repo = await fetch(`https://pixabay.com/api/?key=${apiKey}&q=${fruit.name}&image_type=photo&pretty=true`)
    const data = await repo.json()
    img.src = data.hits[0].webformatURL
    li.textContent = fruit.name
    li.addEventListener('click', removeFruit)
    fruitList.appendChild(li)
    fruitImageList.appendChild(img)

    cal += fruit.nutritions.calories
    fruitNutrition.textContent = cal
}

async function removeFruit(e) {
    const fruit = e.target.textContent
    const resp = await fetch(`https://fruit-api-5v0j.onrender.com/fruits/${fruit}`)

    if (resp.ok) {
        const data = await resp.json()
        cal -= data.nutritions.calories
        fruitNutrition.textContent = cal
        e.target.remove()
}}

async function fetchFruit(fruit) {
    if (fruit === '') return 
    try {
    const resp = await fetch(`https://fruit-api-5v0j.onrender.com/fruits/${fruit}`)
    if (resp.ok) {
        const data = await resp.json()
        addFruit(data)
    }  else {
        throw `Error: http status code = ${resp.status}`
    }
}
 catch (e) {
        console.log(e)}}

//fetch('https://fruit-api-5v0j.onrender.com/fruits')
//https://pixabay.com/api/