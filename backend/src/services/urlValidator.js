export function validateURL(url){

    try{
        const parsedURL = new URL(url);
        if(
            parsedURL.protocol !== "http:" &&
            parsedURL.protocol !== "https:"
        ){
            throw new Error("Only HTTP/HTTPS URLs allowed");
        }
        return true;

    }catch(error){
        throw new Error("Invalid URL");
    }
}