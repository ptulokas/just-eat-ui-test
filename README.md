# 🧪 UI Tech Test Implementation

AI Assisted Next.JS application.

Started from scratch with strict guardrails on what AI can use to minimize the chance of malicious 3rd party modules.

Steering the AI to always localise all the human readable strings in the application.

Created tasks in spec driven development and used agentic AI generation to implement them.

Reviewed and tested all the code and runtime logic.

## Test

Logical node unit tests implemeted around localizations and form validations.

Separated Playwright e2e test suite - tests the UI directly after it's built and running.

## Sonarqube code quality check that runs automatically on every git push to main

Sonarqube score:
[![Quality gate status](https://sonarcloud.io/api/project_badges/measure?project=ptulokas_just-eat-ui-test&metric=alert_status&token=8ae5b4f31e5e4a5c279db5bcf7555113c5bd2d85)](https://sonarcloud.io/summary/new_code?id=ptulokas_just-eat-ui-test)

## Deployed to Vercel for remote testing

It will automatically redirect you to en or fi version depending on your browser language.

https://just-eat-ui-test.vercel.app/


Also to demonstrate basic HTML, CSS and JavaScript knowledge. There's a standalone index.html that implements the UI in the simplest possible way as a single page in the root directory.

See the [standalone index.html](index.html).

The Next.JS app lives under just-eat directory.
AI Assisted Next.JS application.

See the [application README](just-eat/README.md) for setup, scripts and the Playwright end-to-end test demo.

## ❓ Technical Questions

### What approaches did you use when completing the test? Do you use any CSS methodologies or techniques to help this approach?

Initially I used very basic HTML,CSS and Javascript on IDE to make the index.html - I used AI to generate the base and cleaned it up myself. Just using very basic global well formed CSS and few Javascript functions to handle the form states and submit.

The Next.JS application is more professional spec driven AI implementation. I focused on the clean code approach and modular CSS enclapsulation in Next.JS component level.

### If you had more time to spend on the test, what would you like to add to your solution?

I would like to add a backend part to handle the authentication and also enable Google and other SSO signups.

### What browser(s) should we view your test in?

Chrome, but it will run in any browser (well maybe not in IE6 ;)). Also run it on mobile.

### What's your favourite programming language? Why?

Typescript - it hasn't always been but how it structures web world into cleaner code is great.

### Please describe yourself using JSON.


```json
{
    "userData" : {
        "basicInformation": {
            "name": {
                "firstName": "Pekka",
                "lastName": "Tulokas"
            },
            "location": {
                "country": "UK",
                "city": "Gloucester",
                "address": "30 WebRoad",
                "postCode": "GL30WEB"
            },
            "languages": [
                {
                    "language": "Finnish",
                    "level": "native"
                },
                {
                    "language": "English",
                    "level": "fluent"
                }
            ],
            "nationality": "Finnish",
            "countryOfResidence": "United Kingdom",
            "maritalStatus": "married",
            "mobile": "+076543210",
            "landline": "",
            "email": "ptulokas@gmail.com",
            "linkedIn": "https://www.linkedin.com/in/pekka-tulokas-bb888453/"
        },
        "hobbies": [
            {
                "area": "sports",
                "details": "Alpine skiing"
            },
            {
                "area": "sports",
                "details": "Car racing"
            },
            {
                "area": "exercise",
                "details": "Gym"
            },
            {
                "area": "mechanics",
                "details": "Car modifications"
            },
            {
                "area": "nerd",
                "details": "PC building"
            },
            {
                "area": "nerd",
                "details": "Retro gaming"
            },
            {
                "area": "food",
                "details": "cooking"
            },
            {
                "area": "drinks",
                "details": "whisky collection"
            }
        ],
        "favourites": {
            "color": "blue",
            "animal": "dog",
            "food": "meat",
            "car": "BMW"
        },
        "vehicles": [
            {
                "make": "BMW",
                "model": "M535i",
                "year": 1988,
                "horsepower": 1011,
                "topSpeedMPH": 200
            },
            {
                "make": "BMW",
                "model": "330D",
                "year": 2007,
                "horsepower": 330,
                "topSpeedMPH": 160
            },
            {
                "make": "Mazda",
                "model": "MX5",
                "year": 2006,
                "horsepower": 500,
                "topSpeedMPH": 180
            },
            {
                "make": "Porsche",
                "model": "Cayenne",
                "year": 2015,
                "horsepower": 450,
                "topSpeedMPH": 151
            }
        ],
        "randomFacts": [
            {
                "description": "Pekka show in Instagram is not my content but it 70% truthful of who I am",
                "links": [
                    "https://www.instagram.com/pekkashow/reels/"
                ]
            },
            {
                "description": "Car racing is one of my favourite hobbies and there's a very unpopular youtube channel of mine. Most watched videos are always crashes like this one.",
                "links": [
                    "https://www.youtube.com/watch?v=bRc97-OAa34"
                ]
            }
        ]
    }
}
```
