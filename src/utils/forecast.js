const request = require('postman-request')

const forecast = (address, callback) => {
    const url = 'https://api.weatherstack.com/current?access_key=d88123c242559443e622978e3073621c&query=' + address 

    request({ url, json: true }, (error, response, body) => {
        if (error) {
            callback('Unable to connect to weather service!', undefined)
        } else if (body.error) {
            callback('Unable to find location', undefined)
        } else {
            callback(undefined,
                {
                    forecastData: body.current.weather_descriptions[0] + ', It is currently ' + body.current.temperature + ' degress out. There is a ' + body.current.precip + '% chance of rain.',
                    location: body.location.name+', '+ body.location.region+', ' +body.location.country
                }
            )
        }
    })
}

module.exports = forecast