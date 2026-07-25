import { analyzeSEO } from "../src/services/seoAnalyzer.js";


describe("SEO Analyzer",()=>{


test("should give perfect score for complete SEO data",()=>{


    const data={

        title:"My Website",

        description:"Description",

        headings:{
            h1:"Heading"
        }

    };


    const result = analyzeSEO(data);


    expect(result.titleExists)
    .toBe(true);


    expect(result.descriptionExists)
    .toBe(true);


    expect(result.headingStructure)
    .toBe(true);


    expect(result.score)
    .toBe(100);


});



test("should detect missing SEO fields",()=>{


    const data={

        title:"",
        description:"",
        headings:{
            h1:""
        }

    };


    const result = analyzeSEO(data);


    expect(result.score)
    .toBe(0);


});


});