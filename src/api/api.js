const URL_SEAFOOD = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood';

const URL_PORK = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Pork';

const URL_BREAKFAST = 'https://www.themealdb.com/api/json/v1/1/filter.php?c=Breakfast';

export async function getSeafoodMenu() {
    const response = await fetch(URL_SEAFOOD);
    if (!response.ok) {
        throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data.meals;
}

export async function getPorkMenu() {
    const response = await fetch(URL_PORK);
    if (!response.ok) {
        throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data.meals;
}

export async function getBreakfastMenu() {
    const response = await fetch(URL_BREAKFAST);
    if (!response.ok) {
        throw new Error("Network response was not ok");
    }
    const data = await response.json();
    return data.meals;
}