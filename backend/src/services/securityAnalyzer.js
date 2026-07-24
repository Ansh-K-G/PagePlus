import axios from "axios";


export async function analyzeSecurity(url){

    try{

        // Fetch website response
        const response = await axios.get(url, {
            timeout: 10000,
            validateStatus: () => true
        });


        const headers = response.headers;
        const html = response.data;



        // Run all security checks

        const httpsCheck = checkHTTPS(url);

        const headerCheck = checkSecurityHeaders(headers);

        const cookieCheck = checkCookies(headers);

        const mixedContentCheck = checkMixedContent(url, html);



        // Calculate score

        const score = calculateSecurityScore({
            httpsCheck,
            headerCheck,
            cookieCheck,
            mixedContentCheck
        });



        return {

            score,

            https:
                httpsCheck,


            headers:
                headerCheck,


            cookies:
                cookieCheck,


            mixedContent:
                mixedContentCheck

        };


    }catch(error){

        throw new Error(
            "Security analysis failed: " + error.message
        );

    }

}





// -------------------------
// HTTPS CHECK
// -------------------------

function checkHTTPS(url){

    const parsedURL = new URL(url);


    return {

        enabled:
            parsedURL.protocol === "https:",


        message:
            parsedURL.protocol === "https:"
            ? "Website uses HTTPS"
            : "Website does not use HTTPS"

    };

}





// -------------------------
// SECURITY HEADERS CHECK
// -------------------------

function checkSecurityHeaders(headers){


    const securityHeaders = {


        contentSecurityPolicy:
            Boolean(
                headers["content-security-policy"]
            ),


        strictTransportSecurity:
            Boolean(
                headers["strict-transport-security"]
            ),


        xFrameOptions:
            Boolean(
                headers["x-frame-options"]
            ),


        xContentTypeOptions:
            Boolean(
                headers["x-content-type-options"]
            ),


        referrerPolicy:
            Boolean(
                headers["referrer-policy"]
            )

    };



    return securityHeaders;

}





// -------------------------
// COOKIE SECURITY CHECK
// -------------------------

function checkCookies(headers){


    const cookies = headers["set-cookie"];



    if(!cookies){

        return {

            found:false,

            secure:false,

            httpOnly:false,

            sameSite:false

        };

    }



    return {


        found:true,


        secure:
            cookies.every(cookie =>
                cookie.includes("Secure")
            ),



        httpOnly:
            cookies.every(cookie =>
                cookie.includes("HttpOnly")
            ),



        sameSite:
            cookies.every(cookie =>
                cookie.includes("SameSite")
            )

    };


}





// -------------------------
// MIXED CONTENT CHECK
// -------------------------

function checkMixedContent(url, html){


    const isHTTPS =
        new URL(url).protocol === "https:";



    if(!isHTTPS){

        return {

            detected:false,

            message:"Website is not HTTPS"

        };

    }



    const hasHTTPResources =
        html.includes('src="http://')
        ||
        html.includes('href="http://');



    return {


        detected:
            hasHTTPResources,


        message:
            hasHTTPResources
            ?
            "HTTP resources found on HTTPS page"
            :
            "No mixed content detected"

    };


}





// -------------------------
// SECURITY SCORE
// -------------------------

function calculateSecurityScore(checks){


    let score = 0;



    // HTTPS
    if(checks.httpsCheck.enabled)
        score += 30;



    // Headers
    const headers =
        checks.headerCheck;



    if(headers.contentSecurityPolicy)
        score += 15;


    if(headers.strictTransportSecurity)
        score += 15;


    if(headers.xFrameOptions)
        score += 10;


    if(headers.xContentTypeOptions)
        score += 10;



    // Cookies

    if(checks.cookieCheck.secure)
        score += 5;


    if(checks.cookieCheck.httpOnly)
        score += 5;



    // Mixed content

    if(!checks.mixedContentCheck.detected)
        score += 10;



    return score;

}