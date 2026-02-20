Website Configuration Scanner
-
This is a lightweight Node.js tool that scans a public website for common security misconfigurations.

This program:
-
* Detects whether the site is using HTTP or HTTPS
* Attempts access to potentially sensitive and/or misconfigured web routes (i.e. /admin, /login, /.env, etc)
* Checks for important and basic HTTP security headers (i.e. Content-Security-Policy, X-Frame-Options, etc)

It reports on any missing features or detected vulnerabilities and provides a count of the total findings

How to Run
-
Requires:
* Node.js

Install dependencies with "npm install"

Run the scanner like:
"node scanner.js https://www.example.com/"

Replace "https://www.example.com/" with the URL you want to scan!

Dependencies
-
This project uses axios for making HTTP requests

Install with "npm install axios"

Limitations
-

This project was developed for educational purposes and to demonstrate basic security concepts.

It is overly simple on purpose, and is NOT intended to cover all the bases of web security.
It is also not intended to be used or relied upon for actual security systems.

Ethical Considerations
-
Use responsibily! Only scan:
* Systems you own
* Systems you have permission to test

Do not use this tool to probe or otherwise stress third-party systems!

While this tool only performs the most basic of checks, it could be modified to scan large numbers of sites aggresively, or even automate probing on sensitive paths.

This tool may also provide some sense of overconfidence in it's shallow scan, leading to users misunderstanding the true security of their own systems.
