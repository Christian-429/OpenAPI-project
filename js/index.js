const apiEndpoints = {
    randomDog: "https://dog.ceo/api/breeds/image/random",
    ListOfDogs: "https://dog.ceo/api/breeds/list/all"
}

const randomDogBtn = document.querySelector(".getDog");
const listBtn = document.querySelector(".listDogs"); 
const imageContainer = document.querySelector(".picture");
const bodyText = document.querySelector(".bodytext"); 

async function fetchDogImage(endpoint) {
    try {
        const response = await fetch(endpoint);
        if (!response.ok) {
            throw new Error("Couldn't get the api");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error", error);
        throw error; 
    }
}

function displayImage(imageUrl) {
    imageContainer.innerHTML = `<img src="${imageUrl}">`;
}

function displayBreedList(breeds) {
    const breedArray = Object.keys(breeds);
    
    let html = `<h3></h3><ul>`;
    
    breedArray.forEach(breed => {
        if (breeds[breed].length > 0) {
            html += `<li><strong>${breed}</strong> - ${breeds[breed].join(', ')}</li>`;
        } else {
            html += `<li>${breed}</li>`;
        }
    });
    
    html += '</ul>';
    bodyText.innerHTML = html;
}

function getDogType(imageUrl) {
    const breedPart = imageUrl.split('breeds/')[1];
    if (!breedPart) return "Unknown breed";
    
    const breed = breedPart.split('/')[0];
    bodyText.innerHTML = breed.split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

randomDogBtn.addEventListener("click", async () => {
    try {
        const data = await fetchDogImage(apiEndpoints.randomDog);
        displayImage(data.message);
        getDogType(data.message);
    } catch (error) {
        imageContainer.innerHTML = "<p>Error loading random dog</p>";
        bodyText.innerHTML = "";
    }
});

listBtn.addEventListener("click", async () => {
    try {
        const data = await fetchDogImage(apiEndpoints.ListOfDogs);
        displayImage("images/doge.png");
        displayBreedList(data.message);
    } catch (error) {
        bodyText.innerHTML = "<p>Error loading breed list</p>";
        imageContainer.innerHTML = "";
    }
});