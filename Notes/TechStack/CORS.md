CORS (Cross-Origin Resource Sharing) allows a web page from one origin to safely request resources from a different origin while maintaining browser security.
Overview
CORS is a browser security mechanism that controls how web applications running on one domain (origin) can access resources from another domain, protocol, or port. By default, browsers enforce the same-origin policy, which blocks cross-origin requests to prevent unauthorized access to sensitive data. CORS provides a controlled way for servers to allow trusted domains to access their resources using specific HTTP headers like Access-Control-Allow-Origin 


How CORS Works
Simple Requests: For basic HTTP methods like GET, POST, or HEAD with standard content types, the browser sends the request and checks the server’s response headers. If the server includes the correct CORS headers, the browser allows the response to be read by the client script 

Preflight Requests: For requests that may modify server data (e.g., PUT, DELETE, or POST with JSON), the browser first sends an OPTIONS request to the server to check if the actual request is allowed. The server responds with headers indicating permitted methods, origins, and whether credentials like cookies can be sent. Only after approval does the browser send the actual request 

Headers and Credentials: Servers can specify which origins are allowed (Access-Control-Allow-Origin), which HTTP methods are permitted (Access-Control-Allow-Methods), and whether credentials like cookies or HTTP authentication can be included (Access-Control-Allow-Credentials) in cross-origin requests 

Why CORS Is Important
CORS enables secure cross-origin requests for legitimate use cases, such as:

Fetching data from third-party APIs
Loading fonts, images, or WebGL textures from external domains
Accessing resources for complex web applications that rely on multiple servers
Without CORS, browsers would block these requests, limiting functionality. It also prevents security risks like Cross-Site Request Forgery (CSRF) and unauthorized data access by ensuring that only explicitly allowed origins can interact with a server 

Example
If a web page at https://example.com wants to fetch data from https://api.partner.com, the server at api.partner.com must include a header like:

Access-Control-Allow-Origin: https://example.com
This tells the browser that the request is authorized, allowing the client to access the response. If the header is missing or incorrect, the browser blocks the request and shows a CORS error 

CORS thus balances security and flexibility, enabling safe cross-origin resource sharing while protecting users from malicious websites.