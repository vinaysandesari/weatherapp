function showdatas(){
    let input = document.getElementById("input")
    getWeather(input.value);
}



async function getWeather(city){

const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': 'f979e27c68mshc1defb36f096cb9p148e8ejsn5f77f3ee3671',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
	const result = await response.json();
        showData(result.main.temp)
} catch (error) {
	console.error(error);
}
}

function showData(temp) {
    let main = document.getElementById("main")
    main.innerHTML = `
 <h3>Temparature : ${temp}</h3>
 `
}