import { validateURL } from "../src/services/urlValidator.js"

describe("URL Validator", () =>{

    test( "Should accept valid HTTPS URL", () => {

        const result = validateURL("https://google.com");

        expect(result).toBe(true);
    })

    test("Should reject invalid URL", () => {

        expect( () => {

            validateURL("hello-world") 

        }).toThrow("Invalid URL")

    })

    test("Should reject non HTTP protocol", () => {
        
        expect(()=>{

            validateURL("ftp://example.com");

        }).toThrow("Invalid URL")

    })
})