# playwright typescript mode

## Pre-conditions
* install node version: ```v22.20.0```
* install npm version: ```10.9.3```

## Pre-requisites
* Copy your Google Chrome Profile for example:
Copy Profile from: `C:\Users\carojas\AppData\Local\Google\Chrome\User Data\Default` to `C:\Users\carojas\Default`

* Open Chrome (If you need some configuration)
 ``` "C:\Users\carojas\AppData\Local\Google\Chrome\Application\chrome.exe" --user-data-dir="C:\Users\carojas\Default"  ```
 ``` "C:\Users\carojas\AppData\Local\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222 --profile-directory="Default"  ```

## Deploy
* Execute: ```npm install```

## Run
* To run all tests ```npm test```
* To run specific test ```npm test microsoft-teams-calls.test```
* To run specific test step by step ```npx playwright test microsoft-teams-calls.test --debug ```

## Other commands

* Debug ``` SET DEBUG=pw:browser* ```
* Check Profile ``` chrome://version/ ```
