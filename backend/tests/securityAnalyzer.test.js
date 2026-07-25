import { jest } from "@jest/globals";

//Tell Jest to replace axios BEFORE importing securityAnalyzer
jest.unstable_mockModule("axios", () => ({
    default: {
        get: jest.fn()
    }
}));

//Import mocked axios
const axios = await import("axios");

//Import the file that uses axios
const { analyzeSecurity } =
await import("../src/services/securityAnalyzer.js");

describe("Security Analyzer",()=>{


    test("should detect HTTPS security", async()=>{


        axios.default.get.mockResolvedValue({

            headers:{

                "content-security-policy":"yes",
                "strict-transport-security":"yes",
                "x-frame-options":"yes",
                "x-content-type-options":"yes"

            },

            data:"<html></html>"

        });

        const result =
        await analyzeSecurity(
            "https://example.com"
        );

        expect(result.https.enabled)
        .toBe(true);

        expect(result.score)
        .toBeGreaterThan(0);

    });

});