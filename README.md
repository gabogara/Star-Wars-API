# Web Development Project 4 - *MeowDiscover*

Submitted by: **Gabriel Restrepo**

This web app: **MeowDiscover is a React application that fetches random cat images from TheCatAPI and displays key attributes such as breed name, origin, and temperament. Users can interact with the app by banning specific attribute values, preventing them from appearing in future results, and can also view a history of previously displayed cats.**

Time spent: **18** hours spent in total

## Required Features

The following **required** functionality is completed: 

- [x] **Application features a button that creates a new API fetch request on click and displays at least three attributes and an image obtained from the returned JSON data**
  - The type of attribute displayed for each image is consistent across API calls (breed name, origin, temperament)
- [x] **Only one item/data from API call response is viewable at a time and at least one image is displayed per API call**
  - A single result of an API call is displayed at a time 
  - Displayed attributes match the displayed image
  - There is at least one image per API call
- [x] **API call response results should appear random to the user**
  - Clicking the button generates a new random result each time
  - Repeat results are possible but infrequent due to the API dataset size
- [x] **Clicking on a displayed value for one attribute adds it to a displayed ban **list**
  - Multiple attributes are clickable (breed name, origin, temperament)
  - Clicking a value adds it immediately to the ban list
  - Clicking a value in the ban list removes it immediately
- [x] **Attributes on the ban list prevent further images/API results with that attribute from being displayed**
  - Results are filtered before rendering to ensure banned values never appear
  - The app continues fetching until a valid (non-banned) result is found
  -  [x] _To ensure an accurate grade, your recording **must** show that when clicked, an attribute in the ban list is immediately removed from the list of banned attributes_


The following **optional** features are implemented:

- [x] Multiple types of attributes are clickable and can be added to the ban list
- [x] Users can see a stored history of their previously displayed  results from this session
  - A dedicated section of the application displays all the previous images/attributes seen before
  - Each new API call updates the history with the latest valid result

## Video Walkthrough

Here's a walkthrough of implemented required features:

<img src='https://i.imgur.com/79geWW8.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

GIF created with [Kap](https://getkap.co/)

## Notes

One of the main challenges was implementing the ban list logic in a way that prevents banned attributes from appearing in future results. This required using a loop to continuously fetch new data until a valid (non-banned) result was found.

Another challenge was ensuring consistent data display, especially handling cases where the API returned incomplete data (missing breed information). This was solved by filtering out invalid results and using optional chaining and fallback values.

Managing state across multiple components (ban list, current cat, and history) also required careful structuring to keep the UI responsive and predictable.

## License

    Copyright [2026] [Gabriel Restrepo]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.
