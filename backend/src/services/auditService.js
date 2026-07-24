import {validateURL} from "./urlValidator.js";
import {extractWebsiteData} from "./websiteExtractor.js";
import {analyzeSEO} from "./seoAnalyzer.js";
import {analyzeSecurity} from "./securityAnalyzer.js";

export async function performAudit(url){

    // Step 1: Validate URL
    console.log("Validating URL" , url)
    validateURL(url);
    console.log("Validation successfull")

    // Step 2: Fetch website data
    console.log("Extracting website data")
    const websiteData = await extractWebsiteData(url);
    console.log("Data fetched")
    // Step 3: Run audits
    console.log("Seo Analysis")
    const seoReport = analyzeSEO(websiteData);
    console.log("Seo analysis completed")

    console.log("Making SecurityReport ")
    const securityReport = await analyzeSecurity(url);
    console.log("Security report generated")


    console.log("sending response")
    return {
        url,
        basicInfo:{
            title: websiteData.title,
            description: websiteData.description
        },
        seo:{
            ...seoReport
        },
        security:{
            ...securityReport
        }
    };
    console.log("response sent");

}