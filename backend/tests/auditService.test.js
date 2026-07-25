import { jest } from "@jest/globals";


jest.unstable_mockModule(
    "../src/services/urlValidator.js",
    () => ({
        validateURL: jest.fn()
    })
);


jest.unstable_mockModule(
    "../src/services/websiteExtractor.js",
    () => ({
        extractWebsiteData: jest.fn()
    })
);


jest.unstable_mockModule(
    "../src/services/securityAnalyzer.js",
    () => ({
        analyzeSecurity: jest.fn()
    })
);



const { validateURL } =
await import("../src/services/urlValidator.js");


const { extractWebsiteData } =
await import("../src/services/websiteExtractor.js");


const { analyzeSecurity } =
await import("../src/services/securityAnalyzer.js");


const { performAudit } =
await import("../src/services/auditService.js");

describe("Audit Service",()=>{


test("should perform complete audit", async()=>{


validateURL.mockReturnValue(true);


extractWebsiteData.mockResolvedValue({

    title:"Test",

    description:"Description",

    headings:{
        h1:"Heading"
    }

});


analyzeSecurity.mockResolvedValue({

    score:90

});


const result =
await performAudit(
"https://example.com"
);


expect(result.url)
.toBe("https://example.com");


expect(result.basicInfo.title)
.toBe("Test");


expect(result.security.score)
.toBe(90);


});



});